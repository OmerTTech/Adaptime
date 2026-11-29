import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loadTodayRoutine } from "@/store/slices/routineSlice";
import { routineApi } from "@/services/api";
import { ArchiveRestore, ChevronDown, ChevronUp, Loader2 } from "lucide-react";

interface ArchivedItem {
  id: string;
  dateKey: string;
  removedAt: number;
  title: string;
  color: string;
}

/** "3 dk önce" — 24 saatten eski kayıt sunucudan zaten gelmiyor. */
function relativeTime(ms: number): string {
  if (!ms) return "";
  const diff = Date.now() - ms;
  if (diff < 60_000) return "az önce";
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 60) return `${minutes} dk önce`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} sa önce`;
  return new Date(ms).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "short",
  });
}

/**
 * Son silinen görevler: yanlışlıkla silinen görev geri yüklenebilir.
 * Yalnızca son 24 saat gösterilir; eski kayıtlar listeyi doldurmaz.
 */
export default function DeletedTasks() {
  const { token } = useAuth();
  const dispatch = useAppDispatch();
  const [archived, setArchived] = useState<ArchivedItem[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [showArchive, setShowArchive] = useState(false);
  const requestId = useRef(0);
  const taskCount = useAppSelector(
    (s) => s.routine.currentRoutine?.tasks.length ?? 0,
  );

  // Görev eklenip silindikçe arşivi tazele. İstek sırası korunur: geç gelen
  // yanıt yeni listeyi ezmesin.
  useEffect(() => {
    if (!token) return;
    let alive = true;
    const id = ++requestId.current;
    const timer = setTimeout(() => {
      routineApi
        .archive(token, 15)
        .then((res) => {
          if (alive && id === requestId.current) setArchived(res.items ?? []);
        })
        .catch(() => {
          /* sessiz */
        });
    }, 900);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [token, taskCount]);

  // İlk açılış: arşiv hemen bir kez okunur.
  useEffect(() => {
    if (!token) return;
    let alive = true;
    const id = ++requestId.current;
    routineApi
      .archive(token, 15)
      .then((res) => {
        if (alive && id === requestId.current) setArchived(res.items ?? []);
      })
      .catch(() => {
        /* sessiz */
      });
    return () => {
      alive = false;
    };
  }, [token]);

  const restore = async (item: ArchivedItem) => {
    if (!token) return;
    setBusy(item.id);
    try {
      await routineApi.restoreArchived(item.id, token);
      setArchived((prev) => prev.filter((i) => i.id !== item.id));
      await dispatch(loadTodayRoutine(token));
    } finally {
      setBusy(null);
    }
  };

  if (archived.length === 0) return null;

  return (
    <div className="soft-card mt-3 w-full p-4">
      <button
        onClick={() => setShowArchive((v) => !v)}
        className="flex w-full items-center gap-1.5 text-[11px] text-text-muted hover:text-text transition-colors"
      >
        <ArchiveRestore size={12} />
        Son 24 saatte silinenler ({archived.length})
        <span className="flex-1" />
        {showArchive ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>

      {showArchive && (
        <div className="mt-1.5 space-y-1">
          {archived.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2 rounded-xl bg-background/45 px-2.5 py-2 transition-colors hover:bg-surface-hover/40"
            >
              <span
                className="w-2 h-2 rounded-full shrink-0 opacity-70"
                style={{ backgroundColor: item.color }}
              />
              <span
                className="text-xs text-text-muted flex-1 min-w-0 truncate"
                title={item.title}
              >
                {item.title}
              </span>
              <span
                className="text-[10px] text-text-muted/70 shrink-0"
                title={item.dateKey}
              >
                {relativeTime(item.removedAt)}
              </span>
              <button
                onClick={() => restore(item)}
                disabled={busy !== null}
                className="tap shrink-0 px-2.5 py-1 rounded-full bg-primary/15 text-primary text-[11px] font-medium hover:bg-primary/25 disabled:opacity-50"
              >
                {busy === item.id ? (
                  <Loader2 size={11} className="animate-spin" />
                ) : (
                  "Geri yükle"
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
