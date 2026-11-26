import React from 'react';
import { Home, Store, Printer, ReceiptText, User } from 'lucide-react';
import type { MainTabId } from '../types';

interface BottomNavProps {
  activeTab: MainTabId;
  onSelectTab: (tab: MainTabId) => void;
}

const TABS: { id: MainTabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'belanja', label: 'Belanja', icon: Store },
  { id: 'cetak', label: 'Cetak', icon: Printer },
  { id: 'riwayat', label: 'Riwayat', icon: ReceiptText },
  { id: 'profil', label: 'Profil', icon: User },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="Navigasi Utama"
      className="sticky bottom-0 z-40 w-full bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-2 py-1.5 shadow-[0_-4px_20px_rgba(15,23,42,0.05)]"
    >
      <div className="grid grid-cols-5 gap-1">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center rounded-2xl px-1 py-1 transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[#FFEFE5] text-[#F96302]'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.3]' : 'stroke-[1.9]'}`} />
              <span
                className={`text-[10px] mt-0.5 whitespace-nowrap ${
                  isActive ? 'font-bold text-[#F96302]' : 'font-medium text-slate-600'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
