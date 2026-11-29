import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  icon?: LucideIcon;
  actions?: ReactNode;
};

/**
 * Bütün iç sayfaların ortak başlığı: küçük etiket, büyük sakin başlık,
 * yumuşak ikon kutusu ve isteğe bağlı sağ aksiyonlar.
 */
export default function PageHeader({
  eyebrow,
  title,
  description,
  icon: Icon,
  actions,
}: PageHeaderProps) {
  return (
    <header className="page-header mb-6 flex flex-wrap items-start justify-between gap-4">
      <div className="flex min-w-0 items-start gap-3.5">
        {Icon && (
          <span className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(150deg,color-mix(in_oklab,var(--primary)_28%,transparent),color-mix(in_oklab,var(--primary)_8%,transparent))] text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
            <Icon size={20} strokeWidth={1.9} />
          </span>
        )}
        <div className="min-w-0">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-text-muted/75">
            {eyebrow}
          </p>
          <h1 className="mt-1 text-[25px] font-semibold leading-tight tracking-tight text-text sm:text-[28px]">
            {title}
          </h1>
          {description && (
            <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-text-muted">
              {description}
            </p>
          )}
        </div>
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}
