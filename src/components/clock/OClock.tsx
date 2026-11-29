import { useEffect, useState } from "react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { removeTask } from "@/store/slices/routineSlice";
import { openEditModal } from "@/store/slices/uiSlice";
import { formatDuration } from "@/utils";
import { isScheduled } from "@/types";
import { Pencil, Trash2 } from "lucide-react";
import ConfirmDeleteButton from "@/components/ui/ConfirmDeleteButton";

const SIZE = 420;
const CX = SIZE / 2;
const CY = SIZE / 2;
const OUTER_R = 185;
const HOUR_NUM_R = 150;
const TEXT_R = OUTER_R + 24;
const TEXT_SPREAD = 35;

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx: number, cy: number, r: number, a1: number, a2: number) {
  const s = polar(cx, cy, r, a2);
  const e = polar(cx, cy, r, a1);
  const large = a2 - a1 > 180 ? 1 : 0;
  return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 0 ${e.x} ${e.y}`;
}

function timeToAngle(ts: number) {
  const d = new Date(ts);
  const h = d.getHours() % 12;
  const m = d.getMinutes();
  return (h + m / 60) * 30;
}

function isInRange(a: number, start: number, end: number) {
  a = ((a % 360) + 360) % 360;
  const s = ((start % 360) + 360) % 360;
  const e = ((end % 360) + 360) % 360;
  if (s <= e) return a >= s && a <= e;
  return a >= s || a <= e;
}

const RING_STEP = 22;
const MAX_RING = 2;

type AngleInterval = { start: number; end: number };

function normDeg(a: number) {
  return ((a % 360) + 360) % 360;
}

/** Derece aralığını 0-360 arasında parçalara böler (0'ı saran aralıklar için). */
function toAngleIntervals(start: number, end: number): AngleInterval[] {
  const span = end - start;
  if (span >= 360) return [{ start: 0, end: 360 }];
  const s = normDeg(start);
  const e = normDeg(end);
  if (s <= e) return [{ start: s, end: e }];
  return [
    { start: s, end: 360 },
    { start: 0, end: e },
  ];
}

function intervalsOverlap(a: AngleInterval[], b: AngleInterval[]) {
  const pad = 1.5;
  return a.some((x) =>
    b.some((y) => x.start + pad < y.end && y.start + pad < x.end),
  );
}

const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

export default function OClock() {
  const dispatch = useAppDispatch();
  const allTasks = useAppSelector((s) => s.routine.currentRoutine?.tasks ?? []);
  const tasks = allTasks.filter(isScheduled);
  const unscheduledCount = allTasks.length - tasks.length;
  const [, setTick] = useState(0);

  useEffect(() => {
    const i = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(i);
  }, []);

  const now = new Date();
  const h = now.getHours() % 12;
  const m = now.getMinutes();
  const sec = now.getSeconds();

  const hourDeg = h * 30 + m * 0.5;
  const minDeg = m * 6 + sec * 0.1;
  const secDeg = sec * 6;

  const ordered = [...tasks].sort((a, b) => a.startTime - b.startTime);
  const spans = ordered.map((task) => {
    const a1 = timeToAngle(task.startTime);
    let a2 = timeToAngle(task.endTime);
    if (a2 <= a1) a2 += 360;
    return { a1, a2 };
  });

  const taskRanges = ordered.map((task, index) => {
    const { a1, a2 } = spans[index];
    const sweep = a2 - a1;
    const midAngle = normDeg(a1 + sweep / 2);
    // Yazı önce görevin kendi yayına sığar; sığmazsa yalnızca komşularla
    // paylaşılan boşluğun yarısı kadar taşabilir (komşu yazıyla çakışmaz).
    const prevEnd = index > 0 ? spans[index - 1].a2 : a1 - TEXT_SPREAD;
    const nextStart =
      index < spans.length - 1 ? spans[index + 1].a1 : a2 + TEXT_SPREAD;
    const gapBefore = Math.max(0, a1 - prevEnd);
    const gapAfter = Math.max(0, nextStart - a2);
    const leftHalf = Math.min(TEXT_SPREAD, sweep / 2 + gapBefore / 2);
    const rightHalf = Math.min(TEXT_SPREAD, sweep / 2 + gapAfter / 2);
    const textArcDeg = Math.max(0, leftHalf + rightHalf - 2);
    // Düz (teğetsel) yazı: sığabileceği kiriş uzunluğu.
    const chord =
      2 * TEXT_R * Math.sin((Math.min(textArcDeg, 180) * Math.PI) / 360);
    let fontSize = 15;
    while (fontSize > 8 && task.title.length * 0.55 * fontSize > chord) {
      fontSize -= 0.5;
    }
    const maxChars = Math.floor(chord / (0.55 * fontSize));
    const label =
      task.title.length > maxChars && maxChars > 1
        ? `${task.title.slice(0, maxChars - 1).trimEnd()}…`
        : task.title;
    return {
      ...task,
      a1,
      a2,
      sweep,
      fontSize,
      label,
      midAngle,
      // Saatin alt yarısında yazı 180° çevrilir: hiçbir etiket baş aşağı durmaz.
      labelRot: midAngle >= 90 && midAngle < 270 ? midAngle - 180 : midAngle,
      leftHalf,
      rightHalf,
      showLabel: maxChars >= 3,
    };
  });

  // Yazısı komşusuyla çakışan görev bir üst halkaya taşınır; yazılar iç içe binmez.
  const occupied: AngleInterval[][] = [];
  const placed = taskRanges.map((task) => {
    if (!task.showLabel || task.status === "skipped") {
      return { ...task, textRadius: TEXT_R };
    }
    const intervals = toAngleIntervals(
      task.midAngle - task.leftHalf,
      task.midAngle + task.rightHalf,
    );
    let ring = 0;
    while (
      ring < MAX_RING &&
      intervalsOverlap(occupied[ring] ?? [], intervals)
    ) {
      ring += 1;
    }
    (occupied[ring] ??= []).push(...intervals);
    return { ...task, textRadius: TEXT_R + ring * RING_STEP };
  });

  const getTaskForAngle = (angle: number) =>
    taskRanges.find((t) => isInRange(angle, t.a1, t.a2));

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[330px] select-none sm:max-w-[440px] -mb-1 sm:-mb-2">
        <svg viewBox="-70 -70 560 560" className="w-full h-auto">
          <circle
            cx={CX}
            cy={CY}
            r={OUTER_R}
            fill="none"
            stroke="var(--border)"
            strokeWidth="2"
          />

          {taskRanges.map((task) => (
            <path
              key={`ol-${task.id}`}
              d={arcPath(CX, CY, OUTER_R, task.a1, task.a2)}
              fill="none"
              stroke={task.color}
              strokeWidth="2.5"
              opacity={
                task.status === "active"
                  ? 1
                  : task.status === "paused"
                    ? 0.6
                    : 0.7
              }
            />
          ))}

          {taskRanges.map((task) => (
            <circle
              key={`dot-${task.id}`}
              cx={polar(CX, CY, OUTER_R, task.a1).x}
              cy={polar(CX, CY, OUTER_R, task.a1).y}
              r={4}
              fill={task.color}
              stroke="var(--background)"
              strokeWidth="1.5"
            />
          ))}

          {Array.from({ length: 60 }).map((_, i) => {
            const angle = i * 6;
            const task = getTaskForAngle(angle);
            const isHour = i % 5 === 0;
            const r1 = isHour ? OUTER_R - 7 : OUTER_R - 3;
            const r2 = OUTER_R - (isHour ? 16 : 9);
            const p1 = polar(CX, CY, r1, angle);
            const p2 = polar(CX, CY, r2, angle);
            return (
              <line
                key={i}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={task ? task.color : "var(--text-muted)"}
                strokeWidth={isHour ? 2.5 : 1}
                opacity={task ? 1 : isHour ? 0.9 : 0.4}
                strokeLinecap="round"
              />
            );
          })}

          {HOURS.map((num, i) => {
            const pos = polar(CX, CY, HOUR_NUM_R, i * 30);
            return (
              <text
                key={num}
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill="var(--text)"
                fontSize="16"
                fontWeight="700"
                style={{ pointerEvents: "none" }}
              >
                {num}
              </text>
            );
          })}

          <line
            x1={CX}
            y1={CY}
            x2={polar(CX, CY, 95, hourDeg).x}
            y2={polar(CX, CY, 95, hourDeg).y}
            stroke="var(--text)"
            strokeWidth="5"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.3))" }}
          />
          <line
            x1={CX}
            y1={CY}
            x2={polar(CX, CY, 115, minDeg).x}
            y2={polar(CX, CY, 115, minDeg).y}
            stroke="var(--text)"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.3))" }}
          />
          <line
            x1={polar(CX, CY, -15, secDeg).x}
            y1={polar(CX, CY, -15, secDeg).y}
            x2={polar(CX, CY, 120, secDeg).x}
            y2={polar(CX, CY, 120, secDeg).y}
            stroke="var(--primary)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity={0.8}
          />

          <circle cx={CX} cy={CY} r={7} fill="var(--primary)" />
          <circle cx={CX} cy={CY} r={3} fill="var(--background)" />

          {placed.map((task) => {
            if (task.status === "skipped" || !task.showLabel) return null;
            const pos = polar(CX, CY, task.textRadius, task.midAngle);
            return (
              <text
                key={`txt-${task.id}`}
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={task.fontSize}
                fontWeight="600"
                fill="var(--text)"
                stroke="var(--background)"
                strokeWidth={3}
                paintOrder="stroke"
                transform={`rotate(${task.labelRot} ${pos.x} ${pos.y})`}
                style={{ pointerEvents: "auto" }}
              >
                <title>{task.title}</title>
                {task.label}
              </text>
            );
          })}
        </svg>

      </div>

      {/* Sayısal saatin üstünde görev isimleri için yer var: etiketler
         kadranın dışına, SVG'nin alt boşluğuna yazılıyor (iki görev aynı
         ana denk gelirse ikinci halka). Bu yüzden satır kadrana
         yapıştırılmıyor; alt boşluk yalnızca birkaç piksel geri alınıyor. */}
      {/* Saat/dakika tam kadranın altında ortalı kalsın: saniye akışkan
         genişliği yüzünden satırı 10px sola kaydırıyordu. Saniye satırın
         dışında (absolute) duruyor, böylece ana rakamlar merkezde. */}
      <p className="flex items-baseline justify-center tabular-nums leading-none">
        <span
          className="text-2xl sm:text-3xl font-semibold tracking-tight"
          style={{ color: "var(--text)" }}
        >
          {now.toLocaleTimeString("tr-TR", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })}
        </span>
        {/* Saniye sıfır genişlikli bir kutuda: satırın genişliğine girmiyor
           (saat/dakika ortada kalıyor) ama taban çizgisi hizası otomatik
           olsun diye akışta kalıyor. */}
        <span
          className="inline-block w-0 whitespace-nowrap text-xs sm:text-sm font-medium leading-none"
          style={{ color: "var(--text-muted)" }}
        >
          <span className="ml-1.5">:{String(now.getSeconds()).padStart(2, "0")}</span>
        </span>
      </p>

      {tasks.length > 0 && (
        <div className="mt-4 flex flex-wrap justify-center gap-2 max-w-full">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs"
              style={{
                backgroundColor: task.color + "15",
                borderColor: task.color + "30",
              }}
            >
              <div
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: task.color }}
              />
              <span style={{ color: "var(--text)" }}>{task.title}</span>
              <span style={{ color: "var(--text-muted)" }}>
                {formatDuration(task.endTime - task.startTime)}
              </span>
              {task.status === "completed" && (
                <span className="text-xs ml-0.5" style={{ color: task.color }}>
                  ✓
                </span>
              )}
              {task.status === "skipped" && (
                <span className="text-xs ml-0.5 text-danger">✕</span>
              )}
              {(task.status === "pending" || task.status === "skipped" || task.status === "completed") && (
                <>
                  <button
                    onClick={() => dispatch(openEditModal(task.id))}
                    className="ml-1 p-1.5 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                    title="Düzenle"
                  >
                    <Pencil size={14} style={{ color: "var(--text-muted)" }} />
                  </button>
                  <ConfirmDeleteButton
                    onConfirm={() => dispatch(removeTask(task.id))}
                    className="p-1.5 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                    armedClassName="bg-danger text-white ring-2 ring-danger/50"
                    size={14}
                    icon={<Trash2 size={14} style={{ color: "#ef4444" }} />}
                  />
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {tasks.length === 0 && (
        <p className="mt-3 text-[12px] text-text-muted">
          Henüz görev eklenmedi · + ile bir tane ekle
        </p>
      )}

      {unscheduledCount > 0 && (
        <p className="mt-2.5 text-[11.5px] text-text-muted">
          {unscheduledCount} saatsiz görev · Yapılacaklar'da bekliyor
        </p>
      )}
    </div>
  );
}
