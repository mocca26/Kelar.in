import React from 'react';
import { ArrowLeft, HelpCircle } from 'lucide-react';

interface ServiceHeaderProps {
  title: string;
  subtitle: string;
  onBack: () => void;
  onHelp?: () => void;
  badgeText?: string;
  badgeVariant?: 'orange' | 'greenDot' | 'blueDot';
  rightSlot?: React.ReactNode;
}

export const ServiceHeader: React.FC<ServiceHeaderProps> = ({
  title,
  subtitle,
  onBack,
  onHelp,
  badgeText,
  badgeVariant,
  rightSlot,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali"
          className="w-10 h-10 -ml-1 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 active:scale-95 transition cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-[16px] font-bold text-slate-900 truncate leading-tight">{title}</h1>
            {badgeText && badgeVariant === 'orange' && (
              <span className="px-2 py-0.5 rounded-full bg-[#FFEFE5] text-[#EA580C] text-[10px] font-extrabold tracking-wide uppercase shrink-0">
                {badgeText}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            {badgeVariant === 'greenDot' && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
            )}
            <p className="text-[11px] text-slate-500 truncate leading-tight">{subtitle}</p>
          </div>
        </div>
      </div>

      {rightSlot ? (
        rightSlot
      ) : badgeVariant === 'blueDot' && badgeText ? (
        <span className="px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[11px] font-semibold flex items-center gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1D61E7]" />
          {badgeText}
        </span>
      ) : onHelp ? (
        <button
          type="button"
          onClick={onHelp}
          aria-label="Bantuan layanan"
          className="w-10 h-10 rounded-full flex items-center justify-center text-[#1D61E7] hover:bg-blue-50 active:scale-95 transition cursor-pointer shrink-0"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
      ) : null}
    </header>
  );
};
