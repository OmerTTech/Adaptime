import { useMemo, useState } from "react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import {
  completeTask,
  removeTask,
  unscheduleTask,
  updateTask,
} from "@/store/slices/routineSlice";
import {
  CATEGORY_LABEL,
  PRIORITY_LABEL,
  isScheduled,
  type TaskCategory,
  type TaskPriority,
} from "@/types";
import { CheckCircle2, Trash2, X } from "lucide-react";

/**
 * Toplu düzenle: günün tüm görevleri (planlı + saatsiz) tek listede seçilir,
 * sonra öncelik / kategori / süre / plan / durum aynı anda uygulanır.
 * Pencere kapanmaz; arka arkaya birkaç işlem yapılabilir.
 */
export default function BulkTaskModal({ onClose }: { onClose: () => void }) {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector((s) => s.routine.currentRoutine?.tasks ?? []);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [minutes, setMinutes] = useState("30");
  const [applied, setApplied] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const listed = useMemo(
    () =>
      [...tasks]
        .filter((t) => t.status !== "skipped")
        .sort((a, b) => {
          const sa = isScheduled(a) ? 0 : 1;
          const sb = isScheduled(b) ? 0 : 1;
          if (sa !== sb) return sa - sb;
          if (sa === 0) return a.startTime! - b.startTime!;
          return a.title.localeCompare(b.title, "tr");
        }),
    [tasks],
  );

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const ids = [...selected];

  const apply = (label: string, fn: (id: string) => void) => {
    if (ids.length === 0) return;
    ids.forEach(fn);
    setApplied(`${ids.length} göreve uygulandı: ${label}`);
    setConfirmDelete(false);
  };

  const applyUpdates = (updates: Record<string, unknown>, label: string) =>
    apply(label, (id) => dispatch(updateTask({ id, updates })));

  const clearSchedule = () =>
    apply("plan kaldırıldı", (id) => dispatch(unscheduleTask({ id })));

  const setDuration = () => {
    const value = Math.max(5, Math.round(Number(minutes) || 0));
    if (!value) return;
    applyUpdates({ estimatedMinutes: value }, `süre ${value} dk`);
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm flex items-center justify-center px-3"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-border bg-surface p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-text">Toplu düzenle</h3>
          <button
            onClick={onClose}
            aria-label="Kapat"
            className="p-1 text-text-muted hover:text-text"
          >
            <X size={14} />
          </button>
        </div>
        <p className="text-[11px] text-text-muted mt-1">
          Görevleri seç; seçtiğin hepsine aynı işlemi uygula.
        </p>

        <div className="mt-2 flex items-center gap-3 text-[10px] text-text-muted">
          <span>{selected.size} seçili</span>
          <button
            onClick={() => setSelected(new Set(listed.map((t) => t.id)))}
            className="hover:text-primary transition-colors"
          >
            Tümünü seç
          </button>
          <button
            onClick={() => setSelected(new Set())}
            className="hover:text-primary transition-colors"
          >
            Temizle
          </button>
        </div>

        <div className="mt-1.5 max-h-[42vh] overflow-y-auto space-y-1">
          {listed.length === 0 && (
            <p className="text-[11px] text-text-muted">Seçilecek görev yok.</p>
          )}
          {listed.map((t) => {
            const scheduled = isScheduled(t);
            return (
              <label
                key={t.id}
                className="flex items-center gap-2 rounded-lg border border-border bg-background px-2 py-1.5 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selected.has(t.id)}
                  onChange={() => toggle(t.id)}
                  className="w-4 h-4 rounded accent-primary shrink-0"
                />
                <span
                  className={`text-xs flex-1 min-w-0 truncate ${
                    t.status === "completed"
                      ? "text-text-muted line-through"
                      : "text-text"
                  }`}
                  title={t.title}
                >
                  {t.title}
                </span>
                <span className="text-[10px] text-text-muted shrink-0 tabular-nums">
                  {scheduled
                    ? new Date(t.startTime!).toLocaleTimeString("tr-TR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "saatsiz"}
                </span>
              </label>
            );
          })}
        </div>

        <div className="mt-2.5 space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] text-text-muted w-full">Öncelik</span>
            {(
              ["critical", "high", "medium", "low"] as TaskPriority[]
            ).map((p) => (
              <button
                key={p}
                disabled={selected.size === 0}
                onClick={() => applyUpdates({ priority: p }, `öncelik ${PRIORITY_LABEL[p]}`)}
                className="px-2 py-1 rounded-lg border border-border text-text text-[10px] disabled:opacity-40 hover:border-primary/50 transition-colors"
              >
                {PRIORITY_LABEL[p]}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-text-muted shrink-0">Kategori</span>
            <select
              disabled={selected.size === 0}
              defaultValue=""
              onChange={(e) => {
                if (e.target.value)
                  applyUpdates(
                    { category: e.target.value as TaskCategory },
                    `kategori ${CATEGORY_LABEL[e.target.value as TaskCategory]}`,
                  );
                e.target.value = "";
              }}
              className="flex-1 min-w-0 px-2 py-1 rounded-lg bg-background border border-border text-[11px] text-text disabled:opacity-40"
            >
              <option value="">Seç…</option>
              {(Object.keys(CATEGORY_LABEL) as TaskCategory[]).map((c) => (
                <option key={c} value={c}>
                  {CATEGORY_LABEL[c]}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-text-muted shrink-0">Süre</span>
            <input
              type="number"
              min={5}
              step={5}
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              className="w-16 px-2 py-1 rounded-lg bg-background border border-border text-[11px] text-text tabular-nums"
            />
            <span className="text-[10px] text-text-muted">dk</span>
            <button
              disabled={selected.size === 0}
              onClick={setDuration}
              className="px-2 py-1 rounded-lg border border-border text-text text-[10px] disabled:opacity-40 hover:border-primary/50 transition-colors"
            >
              Uygula
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <button
              disabled={selected.size === 0}
              onClick={() => {
                apply("tamamlandı", (id) => dispatch(completeTask(id)));
                setSelected(new Set());
              }}
              className="flex items-center gap-1 px-2 py-1 rounded-lg bg-success/10 border border-success/30 text-success text-[10px] font-medium disabled:opacity-40"
            >
              <CheckCircle2 size={11} /> Tamamla
            </button>
            <button
              disabled={selected.size === 0}
              onClick={clearSchedule}
              className="px-2 py-1 rounded-lg border border-border text-text text-[10px] disabled:opacity-40 hover:border-primary/50 transition-colors"
              title="Seçilenleri saatlerinden çıkarıp yapılacaklara taşır"
            >
              Planı kaldır
            </button>
            <button
              disabled={selected.size === 0}
              onClick={() => {
                if (!confirmDelete) {
                  setConfirmDelete(true);
                  return;
                }
                apply("silindi", (id) => dispatch(removeTask(id)));
                setSelected(new Set());
              }}
              className="ml-auto flex items-center gap-1 px-2 py-1 rounded-lg bg-danger/10 border border-danger/30 text-danger text-[10px] font-medium disabled:opacity-40"
            >
              <Trash2 size={11} />
              {confirmDelete ? "Emin misin?" : "Sil"}
            </button>
          </div>

          {applied && (
            <p className="text-[10px] text-primary leading-snug">{applied}</p>
          )}
        </div>
      </div>
    </div>
  );
}
