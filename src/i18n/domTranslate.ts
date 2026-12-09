/**
 * DOM çeviri katmanı.
 *
 * React bileşenlerine tek tek dokunmadan, ekrandaki Türkçe metinleri
 * seçilen dile çevirir. Orijinal Türkçe değer WeakMap'te saklanır; dil
 * değişince her zaman orijinalden yeniden çevrilir (2. geçişte eski
 * çeviri takılı kalmaz) ve Türkçe'ye dönünce orijinal geri yüklenir.
 */

import { SOURCE_STRINGS } from "./strings";
import type { Lang } from "./index";

interface Rule {
  re: RegExp;
  out: string;
}

export interface Matcher {
  exact: Map<string, string>;
  rules: Rule[];
}

const ATTRS = ["placeholder", "title", "aria-label", "alt"] as const;
const SKIP_SELECTOR = "script, style, code, pre, svg, [data-no-i18n]";

function escapeRe(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function buildMatcher(lang: Lang): Matcher | null {
  if (lang === "tr") return null;
  const dict = SOURCE_STRINGS[lang];
  if (!dict) return null;
  const exact = new Map<string, string>();
  const rules: Rule[] = [];
  for (const [key, value] of Object.entries(dict)) {
    if (!key || key === value) continue;
    if (!key.includes("{")) {
      exact.set(key, value);
      continue;
    }
    const source = key
      .split(/(\{\d+\})/)
      .map((part) => (/^\{\d+\}$/.test(part) ? "(.+?)" : escapeRe(part)))
      .join("");
    const output = value.replace(/\{(\d+)\}/g, (_m, index) => `$${Number(index) + 1}`);
    rules.push({ re: new RegExp(`^${source}$`), out: output });
  }
  // Daha uzun/özel kurallar önce denensin.
  rules.sort((a, b) => b.re.source.length - a.re.source.length);
  return { exact, rules };
}

const matcherCache = new Map<Lang, Matcher | null>();
function getMatcher(lang: Lang): Matcher | null {
  if (!matcherCache.has(lang)) matcherCache.set(lang, buildMatcher(lang));
  return matcherCache.get(lang) ?? null;
}

function withSpacing(original: string, body: string): string {
  const lead = original.match(/^\s*/)?.[0] ?? "";
  const trail = original.match(/\s*$/)?.[0] ?? "";
  return `${lead}${body}${trail}`;
}

export function translateText(value: string, matcher: Matcher): string | null {
  const trimmed = value.replace(/\s+/g, " ").trim();
  if (!trimmed) return null;
  const direct = matcher.exact.get(trimmed);
  if (direct !== undefined) return direct === trimmed ? null : withSpacing(value, direct);
  for (const rule of matcher.rules) {
    if (!rule.re.test(trimmed)) continue;
    const out = trimmed.replace(rule.re, rule.out);
    return out === trimmed ? null : withSpacing(value, out);
  }
  return null;
}

function translateTrimmed(trimmed: string, matcher: Matcher): string | null {
  const direct = matcher.exact.get(trimmed);
  if (direct !== undefined) return direct;
  for (const rule of matcher.rules) {
    if (!rule.re.test(trimmed)) continue;
    return trimmed.replace(rule.re, rule.out);
  }
  return null;
}

// Orijinal (Türkçe) metinleri sakla ki dil değişince hep kaynaktan çevrilsin.
const originalText = new WeakMap<Text, string>();
const originalAttr = new WeakMap<Element, Map<string, string>>();

function getOriginalAttr(el: Element, name: string, current: string): string {
  let map = originalAttr.get(el);
  if (!map) {
    map = new Map();
    originalAttr.set(el, map);
  }
  const existing = map.get(name);
  if (existing !== undefined) return existing;
  map.set(name, current);
  return current;
}

function matchesAnyTranslation(source: string, current: string): boolean {
  const trimmedCurrent = current.replace(/\s+/g, " ").trim();
  const trimmedSource = source.replace(/\s+/g, " ").trim();
  if (trimmedCurrent === trimmedSource) return true;
  for (const lang of ["en", "az"] as const) {
    const m = getMatcher(lang);
    if (!m) continue;
    const out = translateTrimmed(trimmedSource, m);
    if (out !== null && trimmedCurrent === out) return true;
  }
  return false;
}

function resolveSource(current: string, stored: string | undefined): string {
  if (stored === undefined) return current;
  // stored orijinal TR; current ya TR'nin kendisi, ya da EN/AZ çevirisi.
  if (matchesAnyTranslation(stored, current)) return stored;
  // React yeni bir Türkçe metin bastı: kaynağı güncelle.
  return current;
}

function translateTextNode(node: Text, matcher: Matcher) {
  const parent = node.parentElement;
  if (!parent || parent.closest(SKIP_SELECTOR)) return;
  const current = node.nodeValue ?? "";
  const source = resolveSource(current, originalText.get(node));
  if (originalText.get(node) !== source) originalText.set(node, source);

  const next = translateText(source, matcher);
  if (next !== null) {
    if (node.nodeValue !== next) node.nodeValue = next;
  } else {
    // Çeviri yok: orijinali göster.
    if (node.nodeValue !== source) node.nodeValue = source;
  }
}

function translateElementAttrs(element: Element, matcher: Matcher) {
  if (element.closest(SKIP_SELECTOR)) return;
  for (const name of ATTRS) {
    const value = element.getAttribute(name);
    if (value == null) continue;
    const stored = originalAttr.get(element)?.get(name);
    const source = resolveSource(value, stored);
    getOriginalAttr(element, name, source); // ensure map exists
    originalAttr.get(element)!.set(name, source);

    const next = translateText(source, matcher);
    if (next !== null) {
      if (element.getAttribute(name) !== next) element.setAttribute(name, next);
    } else {
      if (element.getAttribute(name) !== source) element.setAttribute(name, source);
    }
  }
}

export function translateTree(root: Node, matcher: Matcher) {
  if (root.nodeType === Node.TEXT_NODE) {
    translateTextNode(root as Text, matcher);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) {
    return;
  }
  const element = root as Element;
  if (element.nodeType === Node.ELEMENT_NODE) translateElementAttrs(element, matcher);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let current: Node | null = walker.currentNode;
  while (current) {
    if (current.nodeType === Node.TEXT_NODE) translateTextNode(current as Text, matcher);
    else if (current.nodeType === Node.ELEMENT_NODE) translateElementAttrs(current as Element, matcher);
    current = walker.nextNode();
  }
}

function restoreTextNodes() {
  if (typeof document === "undefined" || !document.body) return;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node: Node | null = walker.nextNode();
  while (node) {
    const text = node as Text;
    const original = originalText.get(text);
    if (original !== undefined) {
      if (text.nodeValue !== original) text.nodeValue = original;
      originalText.delete(text);
    }
    node = walker.nextNode();
  }
}

function restoreAttributes() {
  if (typeof document === "undefined" || !document.body) return;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
  let node: Node | null = walker.nextNode();
  while (node) {
    const el = node as Element;
    const map = originalAttr.get(el);
    if (map) {
      for (const [name, original] of map) {
        if (el.getAttribute(name) !== original) el.setAttribute(name, original);
      }
      originalAttr.delete(el);
    }
    node = walker.nextNode();
  }
}

const TITLE_TR = "Adaptime - günün akışkan planı";
const TITLE_KNOWN = new Set([
  TITLE_TR,
  "Adaptime - the fluid plan of your day",
  "Adaptime - günün axıcı planı",
]);

function resolveTitle(current: string): string {
  return TITLE_KNOWN.has(current) ? TITLE_TR : current;
}

function restoreTitle() {
  if (typeof document === "undefined") return;
  if (TITLE_KNOWN.has(document.title)) {
    document.title = TITLE_TR;
  }
}

export function installDomTranslator(lang: Lang): () => void {
  if (typeof document === "undefined") {
    return () => undefined;
  }

  const matcher = buildMatcher(lang);
  if (!matcher) {
    restoreTextNodes();
    restoreAttributes();
    restoreTitle();
    return () => undefined;
  }

  // Önceki çeviriden kalanları temizlemek için orijinalden yeniden uygula.
  translateTree(document.body, matcher);
  const sourceTitle = resolveTitle(document.title);
  const nextTitle = translateText(sourceTitle, matcher);
  if (nextTitle !== null) document.title = nextTitle;
  else document.title = sourceTitle;

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "characterData") {
        translateTextNode(record.target as Text, matcher);
      } else if (record.type === "attributes") {
        translateElementAttrs(record.target as Element, matcher);
      } else {
        record.addedNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) translateTextNode(node as Text, matcher);
          else if (node.nodeType === Node.ELEMENT_NODE) translateTree(node, matcher);
        });
      }
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...ATTRS],
  });

  return () => {
    observer.disconnect();
    // Temizlik yok: sonraki kurulum orijinalden yeniden çevirir.
    // TR'ye dönüş matcher==null dalında restore eder.
  };
}
