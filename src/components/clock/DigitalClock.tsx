import { useEffect, useState } from "react";
import { useAppSelector } from "@/store/hooks";
import { useI18n } from "@/i18n";
import { isScheduled } from "@/types";

function clock(ts: number) {
  return new Date(ts).toLocaleTimeString("tr-TR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

/**
 * "Dijital" görünüm: günün akışını analog kadran yerine dev bir dijital saatle
 * gösterir. Ne kart ne arka plan: yalnız gradyanlı rakamlar sayfanın zemininde
 * durur. Tıklanacak öğe yoktur.
 */
export default function DigitalClock() {
  const { locale } = useI18n();
  const [now, setNow] = useState(() => new Date());
  const tasks = useAppSelector((s) => s.routine.currentRoutine?.tasks ?? []);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");

  const dateLabel = now.toLocaleDateString(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const t = now.getTime();
  const planned = tasks.filter(isScheduled).filter((x) => x.status !== "skipped");
  const current = planned.find(
    (x) => x.startTime <= t && x.endTime > t && x.status !== "completed",
  );
  const next = planned
    .filter((x) => x.startTime > t && x.status !== "completed")
    .sort((a, b) => a.startTime - b.startTime)[0];
  const line = current
    ? { label: "Şu an", time: current.startTime, title: current.title }
    : next
      ? { label: "Sırada", time: next.startTime, title: next.title }
      : null;

  return (
    <div className="digital-clock text-center">
      <p className="eyebrow">{dateLabel}</p>

      <time
        dateTime={`${hh}:${mm}:${ss}`}
        aria-label={`Saat ${hh}:${mm}`}
        className="relative mt-3 flex items-end justify-center gap-0.5 sm:gap-1"
      >
        <span className="digital-digits">{hh}</span>
        <span className="digital-colon" aria-hidden="true">
          :
        </span>
        <span className="digital-digits">{mm}</span>
        {/* Saniye satır genişliğine girmesin: rakamlar tam merkezde kalsın. */}
        <span className="digital-seconds absolute bottom-0 left-full">{ss}</span>
      </time>

      <p className="mt-4 text-[12px] text-text-muted">
        {line ? (
          <>
            <span className="text-text font-medium">
              {line.label} · {clock(line.time)}
            </span>
            {" — "}
            {line.title}
          </>
        ) : (
          "Planlanmış görev yok"
        )}
      </p>
    </div>
  );
}
