import { useTheme } from "@/contexts/ThemeContext";

/**
 * Uygulama işareti (logo). Koyu temada parlak, açık temada koyu sürüm
 * kullanılır; ikisi de saydam arka planlıdır.
 */
export default function BrandMark({
  className = "",
  alt = "Adaptime",
}: {
  className?: string;
  alt?: string;
}) {
  const { theme } = useTheme();
  return (
    <img
      src={
        theme === "dark"
          ? "/brand/adaptime-mark-dark.png"
          : "/brand/adaptime-mark-light.png"
      }
      alt={alt}
      draggable={false}
      className={`select-none object-contain ${className}`}
    />
  );
}
