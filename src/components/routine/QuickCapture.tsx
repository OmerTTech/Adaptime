import { useRef, useState } from "react";
import { useAppDispatch } from "@/store/hooks";
import { addTask } from "@/store/slices/routineSlice";
import { Lightbulb, Plus } from "lucide-react";

/**
 * 2.2 — Hızlı yakalama: her ekranda tek satır. Görev saatsiz "Yapılacaklar"
 * listesine düşer; gün sonunda karar verilir. Plan kurmayı beklemez.
 */
export default function QuickCapture() {
  const dispatch = useAppDispatch();
  const [value, setValue] = useState("");
  const [flash, setFlash] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const save = () => {
    const title = value.trim();
    if (!title) return;
    dispatch(addTask({ title, estimatedMinutes: 15 }));
    setValue("");
    setFlash(`Eklendi: ${title}`);
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(null), 2500);
    inputRef.current?.focus();
  };

  return (
    <div className="group glass-panel px-3.5 py-2.5 transition-shadow focus-within:shadow-[0_0_0_1px_var(--ring),0_18px_40px_-24px_var(--primary)]">
      <div className="flex items-center gap-2.5">
        <Lightbulb
          size={14}
          className="shrink-0 text-warning transition-transform duration-300 group-focus-within:scale-110"
        />
        <input
          ref={inputRef}
          data-quick-capture
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              save();
            }
            if (e.key === "Escape") {
              setValue("");
              e.currentTarget.blur();
            }
          }}
          placeholder="Anında ekle… görev yaz, Enter'a bas (kısayol: N)"
          aria-label="Anında görev ekle"
          className="flex-1 min-w-0 bg-transparent text-[13px] text-text placeholder:text-text-muted/80 focus:outline-none"
        />
        <button
          type="button"
          onClick={save}
          disabled={!value.trim()}
          className="tap shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/12 text-primary text-[11px] font-semibold hover:bg-primary/22 disabled:opacity-40"
        >
          <Plus size={11} />
          Ekle
        </button>
      </div>
      {flash && (
        <p className="text-[10px] text-success mt-1 pl-6 truncate">{flash}</p>
      )}
    </div>
  );
}
