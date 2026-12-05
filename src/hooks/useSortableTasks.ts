import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

/**
 * Elle sıralama (drag & drop).
 *
 * İki şekilde başlar:
 * - Satırın sol kenarındaki tutamaçtan: anında.
 * - Satırın herhangi bir yerinde 1 saniye basılı tutunca: dokunmatikte de.
 *
 * Basılı tutma sırasında parmak kaydırılırsa sayfa kaymaz; bırakınca yeni sıra
 * tek seferde kaydedilir. Klavye kullanıcıları tutamacı odaklayıp yukarı/aşağı
 * okuyla görevi taşıyabilir.
 */
const LONG_PRESS_MS = 1000;
const CANCEL_MOVE_PX = 10;
const AUTOSCROLL_EDGE_PX = 72;
// Satırın ortadaki %50'si: doğrudan üzerine bırakınca yer değiştir.
// Kenardaki %25'lik şeritler: araya ekle.
const SWAP_EDGE_RATIO = 0.25;

export interface SortableRowAttrs {
  "data-sortable-id": string;
  onPointerDown: (event: PointerEvent<HTMLElement>) => void;
}

export interface SortableHandleAttrs {
  "data-drag-handle": "true";
  onPointerDown: (event: PointerEvent<HTMLElement>) => void;
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
}

export function useSortableTasks<T extends { id: string }>({
  items,
  onReorder,
  disabled = false,
}: {
  items: T[];
  onReorder: (ids: string[]) => void;
  disabled?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef(items);
  const onReorderRef = useRef(onReorder);
  const disabledRef = useRef(disabled);
  const stopRef = useRef<(() => void) | null>(null);
  const [dragOrder, setDragOrder] = useState<string[] | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    onReorderRef.current = onReorder;
  }, [onReorder]);

  useEffect(() => {
    disabledRef.current = disabled;
  }, [disabled]);

  // Sayfadan çıkarken yarım kalan sürüklemeyi temizle.
  useEffect(() => () => stopRef.current?.(), []);

  const begin = useCallback(
    (event: PointerEvent<HTMLElement>, id: string, immediate: boolean) => {
      if (disabledRef.current) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (!event.isPrimary) return;

      // Satırdaki düğme/bağlantı/input gibi öğeler kendi işini yapsın.
      if (!immediate) {
        const target = event.target as HTMLElement | null;
        if (
          target?.closest(
            "button, a, input, textarea, select, [data-drag-handle]",
          )
        ) {
          return;
        }
      }

      stopRef.current?.();

      const idsAtStart = itemsRef.current.map((item) => item.id);
      if (!idsAtStart.includes(id)) return;

      let order: string[] | null = null;
      let active = false;
      let timer: number | undefined;
      // Parmağın/farenin altında süzülen yarı şeffaf kopya.
      let ghost: HTMLElement | null = null;
      let ghostOffsetX = 0;
      let ghostOffsetY = 0;
      const startX = event.clientX;
      const startY = event.clientY;
      const rowEl = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-sortable-id]",
      );

      const stop = () => {
        if (timer !== undefined) window.clearTimeout(timer);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", stop);
        window.removeEventListener("pointercancel", stop);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("contextmenu", onContextMenu);
        window.removeEventListener("blur", stop);
        document.body.style.userSelect = "";
        document.body.style.cursor = "";
        if (ghost) {
          ghost.remove();
          ghost = null;
        }
        stopRef.current = null;

        if (active && order) {
          const changed = order.some(
            (itemId, index) => itemId !== idsAtStart[index],
          );
          if (changed) onReorderRef.current(order);
        }

        active = false;
        order = null;
        setDragOrder(null);
        setDraggingId(null);
      };

      const onTouchMove = (moveEvent: TouchEvent) => {
        // Uzun basıştan sonra parmak listeyi kaydırmasın, sıra taşınsın.
        if (active) moveEvent.preventDefault();
      };

      const onContextMenu = (menuEvent: Event) => {
        if (active || timer !== undefined) menuEvent.preventDefault();
      };

      const activate = () => {
        if (active) return;
        active = true;
        timer = undefined;
        order = [...idsAtStart];
        setDragOrder([...idsAtStart]);
        setDraggingId(id);
        document.body.style.userSelect = "none";
        document.body.style.cursor = "grabbing";
        window.addEventListener("touchmove", onTouchMove, { passive: false });
        navigator.vibrate?.(12);

        // Satırın bir kopyasını gölgeyle birlikte imlecin altına al.
        if (rowEl) {
          const rect = rowEl.getBoundingClientRect();
          ghost = rowEl.cloneNode(true) as HTMLElement;
          ghost.classList.add("sortable-drag-ghost");
          ghost.removeAttribute("data-sortable-id");
          ghost.setAttribute("aria-hidden", "true");
          ghost.style.width = `${rect.width}px`;
          ghostOffsetX = startX - rect.left;
          ghostOffsetY = startY - rect.top;
          ghost.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0) scale(1.02)`;
          document.body.appendChild(ghost);
        }
      };

      const onMove = (moveEvent: globalThis.PointerEvent) => {
        if (!active) {
          const dx = moveEvent.clientX - startX;
          const dy = moveEvent.clientY - startY;
          if (Math.hypot(dx, dy) > CANCEL_MOVE_PX) stop();
          return;
        }

        if (ghost) {
          ghost.style.transform = `translate3d(${moveEvent.clientX - ghostOffsetX}px, ${moveEvent.clientY - ghostOffsetY}px, 0) scale(1.02)`;
        }

        // Uzun listenin ucuna sürüklerken sayfa kendiliğinden kaysın.
        if (moveEvent.clientY < AUTOSCROLL_EDGE_PX) {
          window.scrollBy(0, -14);
        } else if (
          moveEvent.clientY >
          window.innerHeight - AUTOSCROLL_EDGE_PX
        ) {
          window.scrollBy(0, 14);
        }

        const element = document.elementFromPoint(
          moveEvent.clientX,
          moveEvent.clientY,
        );
        const row = element?.closest<HTMLElement>("[data-sortable-id]");
        if (!row || !containerRef.current?.contains(row)) return;

        const overId = row.dataset.sortableId;
        if (!overId || overId === id || !order) return;

        const rect = row.getBoundingClientRect();
        const ratio = rect.height
          ? (moveEvent.clientY - rect.top) / rect.height
          : 0.5;

        // Görevin gövdesine gelince onunla yer değiştir.
        if (ratio > SWAP_EDGE_RATIO && ratio < 1 - SWAP_EDGE_RATIO) {
          const from = order.indexOf(id);
          const to = order.indexOf(overId);
          if (from === -1 || to === -1) return;
          const next = [...order];
          next[from] = overId;
          next[to] = id;
          order = next;
          setDragOrder(next);
          return;
        }

        // Kenara yaklaşınca araya ekle.
        const without = order.filter((itemId) => itemId !== id);
        const overIndex = without.indexOf(overId);
        if (overIndex === -1) return;

        const after = ratio >= 1 - SWAP_EDGE_RATIO;
        without.splice(overIndex + (after ? 1 : 0), 0, id);
        order = without;
        setDragOrder([...without]);
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", stop);
      window.addEventListener("pointercancel", stop);
      window.addEventListener("contextmenu", onContextMenu);
      window.addEventListener("blur", stop);
      stopRef.current = stop;

      if (immediate) activate();
      else timer = window.setTimeout(activate, LONG_PRESS_MS);
    },
    [],
  );

  const rowProps = useCallback(
    (id: string): SortableRowAttrs => ({
      "data-sortable-id": id,
      onPointerDown: (event) => begin(event, id, false),
    }),
    [begin],
  );

  const handleProps = useCallback(
    (id: string): SortableHandleAttrs => ({
      "data-drag-handle": "true",
      onPointerDown: (event) => begin(event, id, true),
      onKeyDown: (event) => {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
        if (disabledRef.current) return;
        event.preventDefault();

        const ids = itemsRef.current.map((item) => item.id);
        const from = ids.indexOf(id);
        const to = event.key === "ArrowUp" ? from - 1 : from + 1;
        if (from === -1 || to < 0 || to >= ids.length) return;

        const next = [...ids];
        [next[from], next[to]] = [next[to], next[from]];
        onReorderRef.current(next);
      },
    }),
    [begin],
  );

  // Sürükleme sırasında geçici görsel sıra; bırakınca üst bileşen kaydeder.
  const orderedItems = useMemo(() => {
    if (!dragOrder) return items;
    const byId = new Map(items.map((item) => [item.id, item] as const));
    const ordered = dragOrder
      .map((id) => byId.get(id))
      .filter((item): item is T => Boolean(item));
    const seen = new Set(ordered.map((item) => item.id));
    return [...ordered, ...items.filter((item) => !seen.has(item.id))];
  }, [dragOrder, items]);

  return {
    containerRef,
    draggingId,
    orderedItems,
    rowProps,
    handleProps,
  };
}
