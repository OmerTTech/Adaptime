import { useEffect, useRef } from "react";

/**
 * Arka plandaki renkli şekiller kendi kendine çok yavaş süzülür (CSS:
 * `ambient-wander`, 42-62 sn'lik döngüler, 65-80 piksel kayma). Burada yalnızca
 * tepki katmanı var: sayfa kaydırılırken şekiller akar, yazarken minicik
 * bir nefes alır. rAF döngüsü sakinleşince kapanır, süzülme CSS'te sürer.
 */
export default function AmbientField() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Dokunmatik ekranda kaydırma tek tek değil ivmeli/parçalı gelir: aynı
    // itki telefon da şekilleri fırlatıyordu. Parallax yalnız fare/izleme
    // kullanılan geniş ekranlarda çalışır.
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    const blobs = Array.from(
      el.querySelectorAll<HTMLElement>("[data-blob]"),
    );
    if (!blobs.length) return;

    let scrollPos = window.scrollY;
    let push = 0; // kaydırma itkisi
    let typing = 0; // yazma itkisi (küçük)
    let velocity = 0;
    let raf = 0;
    let last = 0;

    const render = (time: number) => {
      const dt = Math.min(32, time - last || 16) / 16;
      last = time;

      const target = push + typing;
      velocity += (target - velocity) * 0.075 * dt;
      push *= 0.945 ** dt;
      typing *= 0.9 ** dt;

      blobs.forEach((blob, i) => {
        const depth = Number(blob.dataset.depth ?? 1);
        const drift = Math.sin(time / 8500 + i * 2.1) * 5;
        const lift = Math.cos(time / 10000 + i * 1.4) * 4;
        const x = velocity * depth * 1.5 + drift;
        const y = -velocity * depth * 0.5 + lift;
        const scale = 1 + Math.min(0.06, Math.abs(velocity) * depth * 0.0012);
        blob.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(
          2,
        )}px, 0) scale(${scale.toFixed(4)})`;
      });

      const moving =
        Math.abs(velocity) > 0.12 ||
        Math.abs(push) > 0.12 ||
        Math.abs(typing) > 0.12;

      raf = moving ? requestAnimationFrame(render) : 0;
      if (!moving) {
        blobs.forEach((blob) => {
          blob.style.transform = "translate3d(0, 0, 0) scale(1)";
        });
      }
    };

    const kick = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(render);
    };

    const onScroll = () => {
      if (!finePointer) return;
      const y = window.scrollY;
      const delta = y - scrollPos;
      scrollPos = y;
      push = Math.max(-240, Math.min(240, push + delta * 0.85));
      kick();
    };

    const onType = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key.length === 1 || event.key === "Backspace") {
        typing = Math.min(finePointer ? 22 : 8, typing + (finePointer ? 5 : 2));
        kick();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onType);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onType);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="ambient-field" aria-hidden="true" ref={rootRef}>
      <span data-blob data-depth="1.15" className="ambient-blob ambient-blob--a" />
      <span data-blob data-depth="0.7" className="ambient-blob ambient-blob--b" />
      <span data-blob data-depth="1.5" className="ambient-blob ambient-blob--c" />
      <span data-blob data-depth="0.45" className="ambient-blob ambient-blob--d" />
    </div>
  );
}
