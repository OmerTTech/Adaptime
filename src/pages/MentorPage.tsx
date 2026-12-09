import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import PageHeader from "@/components/layout/PageHeader";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  clearFirstSteps,
  loadAccountabilityState,
  loadDailyLaunch,
  requestFirstSteps,
  requestMentorCheck,
} from "@/store/slices/mentorSlice";
import { addSubtasks, updateTask } from "@/store/slices/routineSlice";
import CheckActions from "@/components/accountability/CheckActions";
import MentorQuickSettings from "@/components/accountability/MentorQuickSettings";
import { useI18n } from "@/i18n";
import { ACTIVITY_LABEL, type TaskBlock } from "@/types";
import { formatClock, formatRelative } from "@/utils";
import {
  Activity,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  History,
  Loader2,
  RefreshCw,
  Settings2,
  Sparkles,
  Target,
  Timer,
} from "lucide-react";

const LAUNCH_COUNTS = [3, 5, 10] as const;
const LAUNCH_COUNT_KEY = "adaptime-launch-count";

function readLaunchCount(): number {
  const raw = Number(localStorage.getItem(LAUNCH_COUNT_KEY));
  return (LAUNCH_COUNTS as readonly number[]).includes(raw) ? raw : 3;
}

function pickFocusTask(tasks: TaskBlock[]): TaskBlock | null {
  return (
    tasks.find((t) => t.status === "active") ??
    tasks.find((t) => t.status === "paused") ??
    tasks.find((t) => t.status === "pending") ??
    null
  );
}

export default function MentorPage() {
  const { token } = useAuth();
  const dispatch = useAppDispatch();
  const pending = useAppSelector((s) => s.mentor.pending);
  const checks = useAppSelector((s) => s.mentor.checks);
  const activities = useAppSelector((s) => s.mentor.activities);
  const settings = useAppSelector((s) => s.mentor.settings);
  const summary = useAppSelector((s) => s.mentor.summary);
  const ai = useAppSelector((s) => s.mentor.ai);
  const nextCheckAt = useAppSelector((s) => s.mentor.nextCheckAt);
  const dailyLaunch = useAppSelector((s) => s.mentor.dailyLaunch);
  const firstSteps = useAppSelector((s) => s.mentor.firstSteps);
  const firstStepsLoading = useAppSelector((s) => s.mentor.firstStepsLoading);
  const error = useAppSelector((s) => s.mentor.error);
  const tasks = useAppSelector((s) => s.routine.currentRoutine?.tasks ?? []);
  const { t } = useI18n();

  const fallbackTask = useMemo(() => pickFocusTask(tasks), [tasks]);
  const [selectedTaskId, setSelectedTaskId] = useState<string>("");
  const [requesting, setRequesting] = useState(false);
  const [checkNotice, setCheckNotice] = useState<{
    text: string;
    tone: "ok" | "warn";
  } | null>(null);
  const [minutes, setMinutes] = useState(5);
  const [pickedSteps, setPickedSteps] = useState<number[]>([]);
  const [stepsNote, setStepsNote] = useState<string | null>(null);
  // Mentor ayarları site ayarlarında da var; buradan hızlı erişim kalır.
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    if (!selectedTaskId && fallbackTask) setSelectedTaskId(fallbackTask.id);
  }, [fallbackTask, selectedTaskId]);

  // Günlük başlangıç maddesi sayısı (3/5/10) hatırlanır.
  const [launchCount, setLaunchCount] = useState(readLaunchCount);
  const [showLaunchSettings, setShowLaunchSettings] = useState(false);

  useEffect(() => {
    if (token) dispatch(loadDailyLaunch({ token, count: launchCount }));
  }, [token, dispatch, launchCount]);

  // Yeni adım listesi geldiğinde hepsini seçili başlat.
  useEffect(() => {
    setPickedSteps(firstSteps ? firstSteps.steps.map((_, i) => i) : []);
    setStepsNote(null);
  }, [firstSteps]);

  const selectedTask =
    tasks.find((t) => t.id === selectedTaskId) ?? fallbackTask ?? null;

  // Adımlar hangi süreyle üretildiyse gösterim ve ekleme onu kullanır.
  const generatedMinutes = firstSteps?.minutes ?? minutes;
  const stepMinutes =
    firstSteps && firstSteps.steps.length > 0
      ? Math.max(1, Math.round(generatedMinutes / firstSteps.steps.length))
      : 0;

  const handleCheckNow = async () => {
    if (!token || requesting) return;
    setRequesting(true);
    setCheckNotice(null);
    try {
      const result = await dispatch(requestMentorCheck(token)).unwrap();
      // Sunucudaki güncel listeyi çek: eski mesaj ekranda kalmasın.
      dispatch(loadAccountabilityState(token));
      if (result.throttled) {
        setCheckNotice({
          text: t(
            "Çok hızlı bastın; {0} sn sonra tekrar dene.",
            Math.max(1, Math.ceil((result.retryAfterMs ?? 0) / 1000)),
          ),
          tone: "warn",
        });
      } else if (result.check?.generatedBy !== "ai") {
        setCheckNotice({
          text: t(
            "AI yanıt veremedi; kural tabanlı mesaj üretildi. Tekrar deneyebilirsin.",
          ),
          tone: "warn",
        });
      } else {
        setCheckNotice({ text: t("Yeni AI mesajı üretildi."), tone: "ok" });
      }
    } catch {
      /* mentor.error */
    } finally {
      setRequesting(false);
    }
  };

  const handleFirstSteps = async () => {
    if (!token || !selectedTask) return;
    setStepsNote(null);
    try {
      await dispatch(
        requestFirstSteps({
          token,
          taskId: selectedTask.id,
          title: selectedTask.title,
          notes: selectedTask.description ?? null,
          minutes,
        }),
      ).unwrap();
    } catch {
      /* mentor.error */
    }
  };

  const toggleStep = (index: number) => {
    setPickedSteps((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index],
    );
  };

  const applyFirstAction = () => {
    if (!firstSteps || !selectedTask) return;
    const step = firstSteps.steps[0];
    dispatch(
      updateTask({
        id: selectedTask.id,
        updates: { firstAction: step },
      }),
    );
    setStepsNote(t("İlk adım göreve kaydedildi: “{0}”", step));
  };

  const addPickedAsTasks = () => {
    if (!firstSteps || !selectedTask || pickedSteps.length === 0) return;
    const titles = [...pickedSteps]
      .sort((a, b) => a - b)
      .map((index) => firstSteps.steps[index])
      .filter((step): step is string => Boolean(step));
    dispatch(addSubtasks({ id: selectedTask.id, titles }));
    setStepsNote(
      t(
        "{0} adım “{1}” görevine alt görev olarak eklendi.",
        titles.length,
        selectedTask.title,
      ),
    );
    setPickedSteps([]);
  };

  const aiActive = (ai?.availableKeys ?? 0) > 0 && settings?.aiEnabled !== false;

  return (
    <div className="mx-auto max-w-2xl space-y-5 pt-2 lg:pt-8">
      <PageHeader
        eyebrow={t("Hesap verebilirlik")}
        title="AI Mentor"
        icon={BrainCircuit}
        description={
          <>
            {t("Saatlik hesap verebilirlik")} ·{" "}
            {settings?.timezone ?? "Asia/Baku"} ·{" "}
            {settings?.enabled === false
              ? t("kontroller kapalı")
              : nextCheckAt
                ? `${t("sonraki kontrol {0}", formatClock(nextCheckAt))} (${formatRelative(nextCheckAt)})`
                : t("program yok")}
          </>
        }
        actions={
          <>
        <div className="flex items-center gap-1.5">
          <span
            className={`h-8 inline-flex items-center text-[10px] px-2.5 rounded-lg border ${
              aiActive
                ? "border-success/30 text-success bg-success/10"
                : "border-border text-text-muted bg-surface"
            }`}
            title={
              aiActive
                ? `Model: ${ai?.model} · kullanılabilir anahtar: ${ai?.availableKeys}/${ai?.configuredKeys}`
                : "Gemini anahtarı yok veya kota nedeniyle kapalı; kural tabanlı mesajlar kullanılıyor"
            }
          >
            {aiActive ? t("AI aktif") : t("Yerel fallback")}
          </span>
          <button
            onClick={handleCheckNow}
            disabled={!token || requesting}
            className="h-8 inline-flex items-center gap-1.5 px-3 rounded-lg bg-surface border border-border text-xs text-text-muted hover:text-text transition-colors disabled:opacity-50"
          >
            {requesting ? (
              <Loader2 size={12} className="animate-spin" />
            ) : (
              <RefreshCw size={12} />
            )}
            {t("Kontrol et")}
          </button>
          <button
            onClick={() => setSettingsOpen(true)}
            className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-surface border border-border text-text-muted hover:text-text transition-colors"
            title={t("Mentor ayarları")}
            aria-label={t("Mentor ayarları")}
          >
            <Settings2 size={14} />
          </button>
        </div>
          </>
        }
      />

      {error && (
        <div className="text-xs text-danger bg-danger/10 border border-danger/25 rounded-xl px-3 py-2">
          {error}
        </div>
      )}

      {checkNotice && (
        <div
          className={`text-[11px] border rounded-xl px-3 py-2 ${
            checkNotice.tone === "ok"
              ? "text-success bg-success/10 border-success/25"
              : "text-warning bg-warning/10 border-warning/25"
          }`}
        >
          {checkNotice.text}
        </div>
      )}

      {/* Bekleyen kontroller */}
      {pending.length > 0 ? (
        <div className="space-y-3">
          {pending.slice(0, 2).map((check) => (
            <div
              key={check._id}
              className="rounded-2xl border border-primary/25 bg-primary/[0.04] p-4"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] uppercase tracking-wide text-text-muted flex items-center gap-1.5 min-w-0">
                  <Sparkles size={11} className="text-warning shrink-0" />
                  <span className="truncate">
                    {check.taskTitle ?? t("Mentor kontrolü")}
                  </span>
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] text-text-muted">
                    {check.createdAt
                      ? formatClock(new Date(check.createdAt).getTime())
                      : ""}
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-border text-text-muted">
                    {(check.generatedBy ?? check.source) === "ai"
                      ? "AI"
                      : "kural"}
                  </span>
                  <button
                    onClick={handleCheckNow}
                    disabled={!token || requesting}
                    className="flex items-center gap-1 text-[10px] font-medium text-primary hover:text-primary/80 disabled:opacity-50 transition-colors"
                    title="Yeni bir mentor mesajı üret (eski bekleyen mesajın yerini alır)"
                  >
                    {requesting ? (
                      <Loader2 size={10} className="animate-spin" />
                    ) : (
                      <RefreshCw size={10} />
                    )}
                    {t("Yeniden üret")}
                  </button>
                </div>
              </div>
              <p className="text-sm text-text leading-relaxed whitespace-pre-line mb-3">
                {check.message}
              </p>
              {requesting && (
                <p className="text-[10px] text-text-muted mb-2">
                  {t("AI yeni mesajı yazıyor…")}
                </p>
              )}
              <CheckActions check={check} />
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-surface p-4">
          <p className="text-sm text-text">
            {t("Şu an bekleyen kontrol yok.")}{" "}
            {settings?.restUntil && settings.restUntil > Date.now()
              ? t(
                  "Dinlenme modundasın, {0} devam eder.",
                  formatRelative(settings.restUntil),
                )
              : t("Bir sonraki kontrolde ilerlemeni soracağım.")}
          </p>
          <button
            onClick={handleCheckNow}
            disabled={!token || requesting}
            className="mt-2 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/30 text-primary text-xs font-medium hover:bg-primary/20 transition-colors disabled:opacity-50"
          >
            {requesting ? (
              <Loader2 size={12} className="animate-spin" />
            ) : (
              <Sparkles size={12} />
            )}
            {t("Manuel kontrol başlat")}
          </button>
        </div>
      )}

      {/* Daily launch */}
      <div className="rounded-2xl border border-border bg-surface p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-text flex items-center gap-1.5">
            <Target size={14} className="text-primary" />
            {t("Günlük başlangıç")}
          </h3>
          <div className="flex items-center gap-2 relative">
            <button
              onClick={() =>
                token &&
                dispatch(
                  loadDailyLaunch({ token, refresh: true, count: launchCount }),
                )
              }
              className="text-[10px] text-text-muted hover:text-text"
              title={t("Yeniden oluştur")}
            >
              {t("yenile")}
            </button>
            <button
              onClick={() => setShowLaunchSettings((v) => !v)}
              className="p-1 rounded-md text-text-muted hover:text-text hover:bg-surface-hover transition-colors"
              title={t("Günlük başlangıç ayarı (kaç madde)")}
              aria-label={t("Günlük başlangıç ayarı (kaç madde)")}
              aria-expanded={showLaunchSettings}
            >
              <Settings2 size={12} />
            </button>

            {showLaunchSettings && (
              <div className="absolute right-0 top-7 z-20 w-40 rounded-xl border border-border bg-surface p-2 shadow-xl">
                <p className="text-[10px] text-text-muted px-1 mb-1">
                  {t("Kaç madde?")}
                </p>
                <div className="flex gap-1">
                  {LAUNCH_COUNTS.map((n) => (
                    <button
                      key={n}
                      onClick={() => {
                        setLaunchCount(n);
                        localStorage.setItem(LAUNCH_COUNT_KEY, String(n));
                        setShowLaunchSettings(false);
                      }}
                      className={`flex-1 py-1 rounded-lg text-[11px] font-semibold tabular-nums border transition-colors ${
                        launchCount === n
                          ? "bg-primary text-white border-primary"
                          : "bg-background border-border text-text-muted hover:text-text"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        {dailyLaunch ? (
          <ol className="space-y-2 text-sm text-text">
            {(dailyLaunch.items && dailyLaunch.items.length > 0
              ? dailyLaunch.items
              : [
                  {
                    title: dailyLaunch.topTaskTitle,
                    firstStep: dailyLaunch.firstStep,
                    doneCriteria: dailyLaunch.doneCriteria,
                  },
                ]
            ).map((item, idx) => (
              <li key={`${item.title}-${idx}`} className="flex gap-2">
                <span className="text-primary font-bold shrink-0 tabular-nums">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-medium leading-snug break-words">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-text-muted leading-snug mt-0.5">
                    → {item.firstStep}
                  </p>
                  <p className="text-[10px] text-text-muted/80 leading-snug">
                    ✓ {item.doneCriteria}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-xs text-text-muted">
            {error ? t("Oluşturulamadı — yenile'ye bas.") : t("Hazırlanıyor...")}
          </p>
        )}
      </div>

      {/* İlk adımlar */}
      <div className="rounded-2xl border border-border bg-surface p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-sm font-semibold text-text flex items-center gap-1.5">
            <Timer size={14} className="text-warning" />
            {t("İlk adımlar")}
          </h3>
          {firstSteps && firstSteps.taskId === selectedTask?.id && (
            <span className="text-[10px] text-text-muted tabular-nums">
              {t("~{0} dk/adım · {1} adım", stepMinutes, firstSteps.steps.length)}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1 mb-2">
          {[5, 15, 30, 60, 120].map((m) => (
            <button
              key={m}
              onClick={() => setMinutes(m)}
              className={`px-2 py-1 rounded-md text-[10px] tabular-nums border transition-colors ${
                minutes === m
                  ? "bg-warning/10 border-warning/40 text-warning"
                  : "bg-background border-border text-text-muted hover:text-text"
              }`}
            >
              {m} dk
            </button>
          ))}
          <span className="flex items-center gap-1 ml-1 shrink-0">
            <input
              type="number"
              min={5}
              max={240}
              step={5}
              value={minutes}
              onChange={(e) =>
                setMinutes(
                  Math.min(240, Math.max(5, Number(e.target.value) || 5)),
                )
              }
              className="w-14 px-2 py-1 rounded-md bg-background border border-border text-[10px] text-text tabular-nums"
              aria-label={t("Süre (dakika)")}
            />
            <span className="text-[10px] text-text-muted">{t("dk")}</span>
          </span>
        </div>

        <div className="flex gap-2">
          <select
            value={selectedTaskId}
            onChange={(e) => {
              setSelectedTaskId(e.target.value);
              dispatch(clearFirstSteps());
            }}
            className="flex-1 min-w-0 px-2.5 py-2 rounded-lg bg-background border border-border text-xs text-text focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            <option value="">{t("Görev seç...")}</option>
            {tasks
              .filter((t) => t.status !== "completed")
              .map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
          </select>
          <button
            onClick={handleFirstSteps}
            disabled={!selectedTask || firstStepsLoading || !token}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-primary text-white text-xs font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {firstStepsLoading ? (
              <Loader2 size={12} className="animate-spin" />
            ) : (
              <Sparkles size={12} />
            )}
            {t("Adımları üret")}
          </button>
        </div>

        {selectedTask?.firstAction && (
          <p className="text-[11px] text-text-muted mt-2 truncate">
            {t("Kayıtlı ilk adım: {0}", selectedTask.firstAction)}
          </p>
        )}

        {firstSteps && firstSteps.taskId === selectedTask?.id && (
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] uppercase tracking-wide text-text-muted">
                {firstSteps.source === "ai"
                  ? t("AI önerisi")
                  : t("Yerel öneri")}
              </p>
              <div className="flex gap-2 text-[10px]">
                <button
                  onClick={() =>
                    setPickedSteps(firstSteps.steps.map((_, i) => i))
                  }
                  className="text-primary hover:underline"
                >
                  {t("Tümünü seç")}
                </button>
                <button
                  onClick={() => setPickedSteps([])}
                  className="text-text-muted hover:text-text"
                >
                  {t("Temizle")}
                </button>
              </div>
            </div>
            <ol className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
              {firstSteps.steps.map((step, i) => {
                const active = pickedSteps.includes(i);
                return (
                  <li key={i}>
                    <button
                      onClick={() => toggleStep(i)}
                      className={`w-full flex gap-2 text-left text-xs rounded-lg px-2.5 py-2 border transition-colors ${
                        active
                          ? "bg-primary/10 border-primary/40 text-text"
                          : "bg-background border-border text-text-muted hover:text-text"
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 text-[9px] ${
                          active
                            ? "bg-primary border-primary text-white"
                            : "border-border"
                        }`}
                      >
                        {active ? "✓" : ""}
                      </span>
                      <span className="flex-1 min-w-0">{step}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={addPickedAsTasks}
                disabled={pickedSteps.length === 0}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-primary text-white text-xs font-medium hover:bg-primary/90 transition-colors disabled:opacity-40"
              >
                {t("Seçilenleri alt görev ekle ({0})", pickedSteps.length)}
              </button>
              <button
                onClick={applyFirstAction}
                className="px-3 py-2 rounded-lg bg-background border border-border text-xs text-text-muted hover:text-text transition-colors"
              >
                {t("İlk adımı kaydet")}
              </button>
            </div>
            {stepsNote && (
              <p className="text-[11px] text-success">{stepsNote}</p>
            )}
          </div>
        )}
      </div>

      {/* Kontrol geçmişi */}
      <div className="rounded-2xl border border-border bg-surface p-4">
        <h3 className="text-sm font-semibold text-text flex items-center gap-1.5 mb-2">
          <History size={14} className="text-text-muted" />
          {t("Bugünün kontrolleri")}
        </h3>
        {checks.length === 0 ? (
          <p className="text-xs text-text-muted">
            {t("Bugün henüz kontrol yok.")}
          </p>
        ) : (
          <div className="space-y-2">
            {checks.map((check) => (
              <div key={check._id} className="border-l-2 border-border pl-2.5">
                <div className="flex items-center gap-2 text-[10px] text-text-muted">
                  <Clock3 size={10} />
                  {check.createdAt
                    ? formatClock(new Date(check.createdAt).getTime())
                    : ""}
                  <span
                    className={
                      check.status === "answered" ? "text-success" : "text-warning"
                    }
                  >
                    {check.status === "answered"
                      ? t("yanıtlandı")
                      : t("bekliyor")}
                  </span>
                  {check.response && <span>· {check.response}</span>}
                </div>
                <p className="text-xs text-text mt-0.5 whitespace-pre-line">{check.message}</p>
                {check.responseNote && (
                  <p className="text-[11px] text-text-muted mt-0.5">
                    {t("Notun: {0}", check.responseNote)}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Aktivite akışı */}
      <div className="rounded-2xl border border-border bg-surface p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-text flex items-center gap-1.5">
            <Activity size={14} className="text-primary" />
            {t("Bugünkü aktivite")}
          </h3>
          {summary && (
            <span className="text-[10px] text-text-muted tabular-nums">
              {t(
                "odak {0}dk · dinlenme {1}dk",
                summary.focusMinutes,
                summary.restMinutes,
              )}
            </span>
          )}
        </div>
        {activities.length === 0 ? (
          <p className="text-xs text-text-muted">
            {t(
              "Henüz aktivite bildirilmedi. Kontrollerde verdiğin cevaplar burada listelenir.",
            )}
          </p>
        ) : (
          <div className="space-y-1.5">
            {activities.slice(0, 10).map((activity) => (
              <div
                key={activity._id}
                className="flex items-center gap-2 text-xs text-text"
              >
                <CheckCircle2 size={11} className="text-text-muted shrink-0" />
                <span className="shrink-0 text-text-muted tabular-nums">
                  {formatClock(activity.startedAt)}
                </span>
                <span className="truncate">
                  {ACTIVITY_LABEL[activity.kind] ?? activity.kind}
                  {activity.taskTitle ? ` — ${activity.taskTitle}` : ""}
                </span>
                {activity.note && (
                  <span className="text-text-muted truncate hidden sm:inline">
                    “{activity.note}”
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      <MentorQuickSettings
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
      />
    </div>
  );
}
