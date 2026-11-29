import { useState } from "react";
import { useAppDispatch } from "@/store/hooks";
import { openAddModal } from "@/store/slices/uiSlice";
import { LayoutTemplate, Plus, Sparkles, X } from "lucide-react";
import TemplatePickerModal from "@/components/routine/TemplatePickerModal";

export default function AddRoutineFAB() {
  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);

  return (
    <div className="fixed bottom-[calc(6.5rem+env(safe-area-inset-bottom))] right-5 z-50 lg:bottom-[calc(2.25rem+env(safe-area-inset-bottom))] lg:right-8">
      {isOpen && (
        <div className="absolute bottom-[4.5rem] right-0 space-y-2">
          <button
            onClick={() => {
              dispatch(openAddModal());
              setIsOpen(false);
            }}
            className="tap animate-enter flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-panel text-text text-sm font-medium hover:bg-surface-hover whitespace-nowrap"
          >
            <Plus size={16} className="text-primary" />
            Manuel Ekle
          </button>
          <button
            onClick={() => {
              dispatch(openAddModal("ai"));
              setIsOpen(false);
            }}
            className="tap animate-enter stagger-1 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-panel text-text text-sm font-medium hover:bg-surface-hover whitespace-nowrap"
          >
            <Sparkles size={16} className="text-warning" />
            AI ile Oluştur
          </button>
          <button
            onClick={() => {
              setShowTemplates(true);
              setIsOpen(false);
            }}
            className="tap animate-enter stagger-2 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-panel text-text text-sm font-medium hover:bg-surface-hover whitespace-nowrap"
          >
            <LayoutTemplate size={16} className="text-success" />
            Şablon Kullan
          </button>
        </div>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Menüyü kapat" : "Görev ekle"}
        className={`tap flex size-14 items-center justify-center rounded-full border border-white/25 transition-all duration-300 hover:scale-105 active:scale-95 ${
          isOpen
            ? "rotate-45 glass-panel"
            : "bg-[linear-gradient(140deg,var(--primary),color-mix(in_oklab,var(--primary)_70%,var(--primary-bright)))] text-primary-foreground shadow-[0_14px_34px_-12px_var(--primary)]"
        }`}
      >
        {isOpen ? (
          <X size={24} className="text-text -rotate-0 transition-transform duration-300" />
        ) : (
          <Plus size={24} />
        )}
      </button>
      {showTemplates && (
        <TemplatePickerModal onClose={() => setShowTemplates(false)} />
      )}
    </div>
  );
}
