import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setViewMode } from "@/store/slices/uiSlice";
import { Clock, List, Timer } from "lucide-react";
import type { ViewMode } from "@/types";

const MODES: { id: ViewMode; label: string; icon: typeof Clock }[] = [
  { id: "oclock", label: "Saat", icon: Clock },
  { id: "digital", label: "Dijital", icon: Timer },
  { id: "timeline", label: "Timeline", icon: List },
];

export default function ViewToggle() {
  const dispatch = useAppDispatch();
  const viewMode = useAppSelector((state) => state.ui.viewMode);

  return (
    <div className="glass-panel flex items-center gap-1 rounded-full p-1">
      {MODES.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => dispatch(setViewMode(id))}
          data-active={viewMode === id}
          aria-pressed={viewMode === id}
          title={`${label} görünümü`}
          className="chip tap"
        >
          <Icon size={14} />
          {label}
        </button>
      ))}
    </div>
  );
}
