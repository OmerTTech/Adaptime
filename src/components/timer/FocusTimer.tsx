import { useEffect, useState, useCallback, Fragment } from "react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { formatTime, timestampToTime } from "@/utils";
import {
  Play,
  Pause,
  CheckCircle,
  SkipForward,
  Zap,
  TimerOff,
  Pencil,
  ListTodo,
  AlarmClock,
} from "lucide-react";
import {
  completeTask,
  pauseTask,
  skipTask,
  adjustStartedAt,
  resumeTask,
  updateTask,
  unscheduleTask,
} from "@/store/slices/routineSlice";
import { isScheduled, type ScheduledTask } from "@/types";
import { playSound } from "@/services/sound";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  openPauseModal,
  openFlowModal,
  openEarlyFinishModal,
  openEditModal,
} from "@/store/slices/uiSlice";

export default function FocusTimer() {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector(
    (state) => state.routine.currentRoutine?.tasks ?? [],
  );
  const isPauseModalOpen = useAppSelector((state) => state.ui.isPauseModalOpen);
  const isPreviewModalOpen = useAppSelector(
    (state) => state.ui.isPreviewModalOpen,
  );
  const isFlowModalOpen = useAppSelector((state) => state.ui.isFlowModalOpen);
  const isEarlyFinishModalOpen = useAppSelector(
    (state) => state.ui.isEarlyFinishModalOpen,
  );
  const [now, setNow] = useState(Date.now());
  const [isEditStartDialogOpen, setIsEditStartDialogOpen] = useState(false);
  const [adjustedStartTime, setAdjustedStartTime] = useState("");
  // Aynı anda çalışan görevlerden hangisi ana kartta gösterilecek.
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Aynı anda birden çok görev çalışabilir: hepsi aynı panelde listelenir.
  const runningTasks = tasks.filter(
    (t): t is ScheduledTask =>
      isScheduled(t) && (t.status === "active" || t.status === "paused"),
  );
  const currentTask: ScheduledTask | undefined =
    runningTasks.find((t) => t.id === selectedId) ?? runningTasks[0];

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Planlanan bitiş geçtiğinde bir kez ses çal ve kartı uyarı moduna al.
  const timeUpKey = currentTask
    ? `${currentTask.id}:${currentTask.endTime}`
    : null;
  const [rungKey, setRungKey] = useState<string | null>(null);
  useEffect(() => {
    if (!currentTask || !timeUpKey) return;
    const over = now >= currentTask.endTime;
    if (over && currentTask.status === "active" && rungKey !== timeUpKey) {
      setRungKey(timeUpKey);
      playSound("focusEnd");
    }
    if (!over && rungKey === timeUpKey) setRungKey(null);
  }, [now, currentTask, timeUpKey, rungKey]);

  const handlePause = useCallback(() => {
    if (!currentTask) return;
    dispatch(pauseTask(currentTask.id));
  }, [currentTask, dispatch]);

  const handleResume = useCallback(() => {
    if (!currentTask) return;
    dispatch(openPauseModal({ taskId: currentTask.id, pauseDuration: 0 }));
  }, [currentTask, dispatch]);

  const handleComplete = useCallback(() => {
    if (!currentTask) return;
    dispatch(completeTask(currentTask.id));
    playSound("taskComplete");
  }, [currentTask, dispatch]);

  const handleSkip = useCallback(() => {
    if (!currentTask) return;
    dispatch(skipTask(currentTask.id));
  }, [currentTask, dispatch]);

  const handleFlowState = useCallback(() => {
    if (!currentTask) return;
    dispatch(openFlowModal({ taskId: currentTask.id }));
  }, [currentTask, dispatch]);

  const handleEarlyFinish = useCallback(() => {
    if (!currentTask) return;
    dispatch(openEarlyFinishModal({ taskId: currentTask.id }));
  }, [currentTask, dispatch]);

  const handleOpenEditStart = useCallback(() => {
    if (!currentTask) return;
    setAdjustedStartTime(timestampToTime(currentTask.startTime));
    setIsEditStartDialogOpen(true);
  }, [currentTask]);

  const handleConfirmEditStart = useCallback(() => {
    if (!currentTask || !adjustedStartTime) return;
    const [h, m] = adjustedStartTime.split(":").map(Number);
    const newStartedAt = new Date(currentTask.startTime);
    newStartedAt.setHours(h, m, 0, 0);
    dispatch(
      adjustStartedAt({
        id: currentTask.id,
        startedAt: newStartedAt.getTime(),
      }),
    );
    setIsEditStartDialogOpen(false);
  }, [currentTask, adjustedStartTime, dispatch]);

  // İkinci düğme: girilen saati hem odak sayacının başına hem de görevin
  // planlanan başlangıcına yazar.
  const handleShiftStartTo = useCallback(() => {
    if (!currentTask || !adjustedStartTime) return;
    const [h, m] = adjustedStartTime.split(":").map(Number);
    const newStart = new Date(currentTask.startTime);
    newStart.setHours(h, m, 0, 0);
    dispatch(
      updateTask({
        id: currentTask.id,
        updates: {
          startTime: newStart.getTime(),
          startedAt: newStart.getTime(),
          originalDuration: Math.max(
            60_000,
            currentTask.endTime - newStart.getTime(),
          ),
        },
      }),
    );
    setIsEditStartDialogOpen(false);
  }, [currentTask, adjustedStartTime, dispatch]);

  if (!currentTask) return null;

  const totalDuration = currentTask.endTime - currentTask.startTime;
  const pausedTime =
    currentTask.status === "paused" && currentTask.pausedAt
      ? Math.max(0, now - currentTask.pausedAt)
      : 0;

  const activeStart = currentTask.startedAt ?? currentTask.startTime;
  const workedMs = Math.max(
    0,
    now - activeStart - currentTask.pausedDuration - pausedTime,
  );
  const elapsed = Math.max(0, now - currentTask.startTime);
  const preGap = currentTask.startedAt
    ? Math.max(0, currentTask.startedAt - currentTask.startTime)
    : 0;
  const preGapPct = totalDuration > 0 ? (preGap / totalDuration) * 100 : 0;
  const workedPct = totalDuration > 0 ? (workedMs / totalDuration) * 100 : 0;
  const pausePct =
    totalDuration > 0 && currentTask.status === "paused"
      ? (pausedTime / totalDuration) * 100
      : 0;

  const remaining = Math.max(0, currentTask.endTime - now);
  const remainingMinutes = Math.ceil(remaining / 60000);

  const elapsedSec = Math.floor(elapsed / 1000);
  const eHours = Math.floor(elapsedSec / 3600);
  const eMinutes = Math.floor((elapsedSec % 3600) / 60);
  const eSeconds = elapsedSec % 60;

  const focusSec = Math.floor(workedMs / 1000);
  const fHours = Math.floor(focusSec / 3600);
  const fMinutes = Math.floor((focusSec % 3600) / 60);
  const fSeconds = focusSec % 60;

  const pauseSec = Math.floor(pausedTime / 1000);
  const pHours = Math.floor(pauseSec / 3600);
  const pMinutes = Math.floor((pauseSec % 3600) / 60);
  const pSeconds = pauseSec % 60;

  const remSec = Math.floor(remaining / 1000);
  const rHours = Math.floor(remSec / 3600);
  const rMinutes = Math.floor((remSec % 3600) / 60);
  const rSeconds = remSec % 60;

  const hasTimeLeft = remainingMinutes > 5;
  const overtimeMs =
    currentTask.status === "active"
      ? Math.max(0, now - currentTask.endTime)
      : 0;
  const overtimeMinutes = Math.floor(overtimeMs / 60000);
  const isTimeUp = overtimeMs > 0;
  const dimmed =
    isPauseModalOpen ||
    isPreviewModalOpen ||
    isFlowModalOpen ||
    isEarlyFinishModalOpen;

  return (
    <Fragment>
    <div
      data-focus-timer="true"
      className={`w-full max-w-lg mx-auto transition-opacity ${dimmed ? "opacity-30 pointer-events-none" : ""}`}
    >
      <div
        className="relative rounded-[2.25rem] border p-8 text-center transition-all"
        style={{
          borderColor: currentTask.color + "38",
          backgroundColor: currentTask.color + "0d",
          backdropFilter: "blur(30px) saturate(160%)",
          WebkitBackdropFilter: "blur(30px) saturate(160%)",
          boxShadow: isTimeUp
            ? "0 0 0 3px rgba(239,68,68,0.16), 0 28px 70px -34px rgba(239,68,68,0.55)"
            : `0 26px 64px -34px ${currentTask.color}66`,
        }}
      >
        {currentTask.status === "active" && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: currentTask.color }}
            >
              ODAKLANIYOR
            </span>
          </div>
        )}
        {currentTask.status === "paused" && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-warning text-black">
              DURAKLATILDI
            </span>
          </div>
        )}

        <div className="flex items-center justify-center gap-1.5 mt-2">
          <h2 className="text-xl font-bold text-text break-words">
            {currentTask.title}
          </h2>
          <button
            onClick={() => dispatch(openEditModal(currentTask.id))}
            className="p-1.5 rounded-lg text-text-muted hover:text-text hover:bg-surface-hover transition-colors shrink-0"
            title="Düzenle (başlık, saat, süre) — görev çalışırken de açık"
          >
            <Pencil size={13} />
          </button>
        </div>

        {isTimeUp && (
          <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-danger/15 text-danger text-[11px] font-semibold animate-pulse">
            <AlarmClock size={12} />
            SÜRE BİTTİ · {overtimeMinutes} dk fazla
          </div>
        )}

        <div className="my-6">
          <div
            className="text-6xl font-mono font-bold tabular-nums"
            style={{ color: currentTask.color }}
          >
            {eHours > 0 && `${eHours}:`}
            {String(eMinutes).padStart(2, "0")}:
            {String(eSeconds).padStart(2, "0")}
          </div>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <p className="text-xs text-text-muted">geçen süre</p>
            {preGap > 0 && (
              <button
                onClick={handleOpenEditStart}
                className="p-0.5 rounded hover:bg-surface-hover text-text-muted hover:text-text transition-colors"
                title="Başlangıç zamanını düzelt"
              >
                <Pencil size={11} />
              </button>
            )}
          </div>
          <div className="flex items-center justify-center gap-3 mt-2 text-xs">
            <span className="text-text-muted">
              odaklanma {fHours > 0 && `${fHours}:`}
              {String(fMinutes).padStart(2, "0")}:
              {String(fSeconds).padStart(2, "0")}
            </span>
            {currentTask.status === "paused" && (
              <span className="text-warning">
                duraklatma {pHours > 0 && `${pHours}:`}
                {String(pMinutes).padStart(2, "0")}:
                {String(pSeconds).padStart(2, "0")}
              </span>
            )}
            {currentTask.status === "active" && (
              <span className="text-text-muted">
                kalan {rHours > 0 && `${rHours}:`}
                {String(rMinutes).padStart(2, "0")}:
                {String(rSeconds).padStart(2, "0")}
              </span>
            )}
          </div>
        </div>

        <div className="h-2.5 bg-border rounded-full overflow-hidden mb-6 flex">
          {preGapPct > 0 && (
            <div
              className="h-full transition-all duration-1000"
              style={{
                width: `${preGapPct}%`,
                backgroundColor: "var(--text-muted)",
                opacity: 0.2,
              }}
            />
          )}
          <div
            className="h-full transition-all duration-1000"
            style={{
              width: `${Math.max(0, workedPct)}%`,
              backgroundColor: currentTask.color,
              opacity: currentTask.status === "paused" ? 0.6 : 1,
            }}
          />
          {currentTask.status === "paused" && pausePct > 0 && (
            <div
              className="h-full transition-all duration-1000"
              style={{
                width: `${pausePct}%`,
                backgroundColor: "#f59e0b",
              }}
            />
          )}
        </div>

        <div className="flex items-center justify-center gap-3">
          {currentTask.status === "active" && (
            <button
              onClick={handlePause}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-warning/10 text-warning hover:bg-warning/20 border border-warning/30 transition-all font-medium text-sm"
            >
              <Pause size={18} />
              Durdur
            </button>
          )}
          {currentTask.status === "paused" && (
            <button
              onClick={handleResume}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-success/10 text-success hover:bg-success/20 border border-success/30 transition-all font-medium text-sm"
            >
              <Play size={18} />
              Devam Et
            </button>
          )}
          <button
            onClick={handleComplete}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 border border-primary/30 transition-all font-medium text-sm"
          >
            <CheckCircle size={18} />
            Tamamla
          </button>
          <button
            onClick={handleSkip}
            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-surface border border-border text-text-muted hover:text-text hover:border-border/80 transition-all text-sm"
          >
            <SkipForward size={18} />
          </button>
        </div>

        {(currentTask.status === "active" || currentTask.status === "paused") && (
          <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
            <button
              onClick={handleFlowState}
              title="Flow: süre uzadı, kalan planı yeniden ayarla (kes / kaydır / dengele)"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all text-xs font-medium ${
                isTimeUp
                  ? "bg-warning text-black border-warning animate-pulse"
                  : "bg-warning/10 text-warning hover:bg-warning/20 border-warning/20"
              }`}
            >
              <Zap size={12} />
              {isTimeUp ? "Planı uyarla" : "+Flow"}
            </button>
            {hasTimeLeft && (
              <button
                onClick={handleEarlyFinish}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-success/10 text-success hover:bg-success/20 border border-success/20 transition-all text-xs font-medium"
              >
                <TimerOff size={12} />
                Erken Bitir
              </button>
            )}
            <button
              onClick={() => dispatch(unscheduleTask({ id: currentTask.id }))}
              title="Planı kaldır: görevi saatlerinden ayır ve yapılacaklar listesine geri taşı"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border text-text-muted hover:text-text text-xs font-medium transition-all"
            >
              <ListTodo size={12} />
              Yapılacaklara al
            </button>
          </div>
        )}

        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-text-muted">
          <span>
            {formatTime(currentTask.startTime)} -{" "}
            {formatTime(currentTask.endTime)}
          </span>
          {currentTask.flowExtensions > 0 && (
            <span className="text-warning">
              +{currentTask.flowExtensions} flow
            </span>
          )}
        </div>
      </div>
    </div>

    {runningTasks.length > 1 && (
      <div className="w-full max-w-md mx-auto mt-3 rounded-xl border border-border bg-surface p-3">
        <p className="text-[11px] uppercase tracking-wide text-text-muted mb-2">
          {runningTasks.length} görev aynı anda çalışıyor · seçmek için dokun
        </p>
        <div className="space-y-1">
          {runningTasks.map((t) => {
            const selected = t.id === currentTask.id;
            return (
              <div
                key={t.id}
                className={`flex items-center gap-2 text-xs rounded-lg px-1.5 py-1 transition-colors ${
                  selected ? "bg-primary/10 ring-1 ring-primary/40" : ""
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: t.color }}
                />
                <button
                  onClick={() => setSelectedId(t.id)}
                  className={`truncate flex-1 text-left ${
                    selected ? "text-text font-medium" : "text-text-muted hover:text-text"
                  }`}
                  title="Bu görevi üstteki odak kartında göster"
                >
                  {t.title}
                  {t.status === "paused" && " (duraklatıldı)"}
                </button>
                <span className="tabular-nums text-text-muted shrink-0">
                  {formatTime(t.startTime)}–{formatTime(t.endTime)}
                </span>
                <button
                  onClick={() => {
                    if (t.status === "active") {
                      dispatch(pauseTask(t.id));
                    } else {
                      dispatch(resumeTask(t.id));
                    }
                  }}
                  className={`p-1 rounded shrink-0 transition-colors ${
                    t.status === "active"
                      ? "text-warning hover:bg-warning/10"
                      : "text-success hover:bg-success/10"
                  }`}
                  title={t.status === "active" ? "Durdur" : "Devam et"}
                >
                  {t.status === "active" ? <Pause size={13} /> : <Play size={13} />}
                </button>
                <button
                  onClick={() => {
                    dispatch(completeTask(t.id));
                    playSound("taskComplete");
                  }}
                  className="p-1 rounded text-success hover:bg-success/10 shrink-0"
                  title="Tamamla"
                >
                  <CheckCircle size={13} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    )}

    <Dialog
      open={isEditStartDialogOpen}
      onOpenChange={setIsEditStartDialogOpen}
    >
      <DialogContent>
        <DialogTitle>Başlangıç Zamanını Düzelt</DialogTitle>
        <p className="text-sm text-text-muted">
          Bu göreve gerçekte başladığınız zamanı girin.
        </p>
        <div className="my-2">
          <Input
            type="time"
            value={adjustedStartTime}
            onChange={(e) => setAdjustedStartTime(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap justify-end gap-2 mt-4">
          <button
            onClick={() => setIsEditStartDialogOpen(false)}
            className="px-4 py-2 rounded-lg border border-border text-text-muted hover:text-text transition-colors text-sm"
          >
            İptal
          </button>
          <button
            onClick={handleShiftStartTo}
            className="px-4 py-2 rounded-lg border border-primary/40 text-primary hover:bg-primary/10 transition-colors text-sm font-medium"
            title="Bu saati görevin planlanan başlangıcı yapar"
          >
            Başlangıcı da buna çek
          </button>
          <button
            onClick={handleConfirmEditStart}
            className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors text-sm font-medium"
          >
            Onayla
          </button>
        </div>
      </DialogContent>
    </Dialog>
    </Fragment>
  );
}
