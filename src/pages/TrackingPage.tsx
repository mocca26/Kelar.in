import React, { useState } from 'react';
import {
  GraduationCap,
  ShoppingBag,
  Store,
  Printer,
  Bike,
  MapPin,
  Navigation,
  Star,
  MessageSquare,
  Phone,
  Check,
  Compass,
  BookOpen,
  FileText,
  RotateCcw,
  ChevronRight,
} from 'lucide-react';
import type { ActiveOrder, OrderHistoryItem, ScreenId } from '../types';
import { formatRupiah } from '../data/mockData';
import { ProductThumb } from '../components/ProductThumb';

interface TrackingPageProps {
  activeOrder: ActiveOrder;
  orderHistory: OrderHistoryItem[];
  cartCount: number;
  onNavigate: (screen: ScreenId) => void;
  onOpenChatCourier: () => void;
  onCallCourier: () => void;
  onOpenInvoice: (order: OrderHistoryItem) => void;
  onReorder: (order: OrderHistoryItem) => void;
}

export const TrackingPage: React.FC<TrackingPageProps> = ({
  activeOrder,
  orderHistory,
  cartCount,
  onNavigate,
  onOpenChatCourier,
  onCallCourier,
  onOpenInvoice,
  onReorder,
}) => {
  const [tab, setTab] = useState<'active' | 'history'>('active');

  return (
    <div className="pb-6">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#F96302] flex items-center justify-center text-white">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="text-[18px] font-extrabold text-[#F96302] tracking-tight">Kelar.in</span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('keranjang')}
          aria-label="Keranjang"
          className="relative w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
        >
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F96302]" />
          )}
        </button>
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* Title Row */}
        <div className="flex items-center justify-between">
          <h1 className="text-[19px] font-extrabold text-slate-900">Status & Riwayat Pesanan</h1>
          <span className="px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[11px] font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1D61E7]" />
            Live
          </span>
        </div>

        {/* Segmented Tabs */}
        <div className="bg-slate-100 p-1 rounded-2xl grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => setTab('active')}
            className={`py-2.5 px-3 rounded-xl text-[12.5px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              tab === 'active'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <span>Sedang Berjalan</span>
            <span className="w-5 h-5 rounded-full bg-[#F96302] text-white text-[10.5px] font-extrabold flex items-center justify-center tabular-nums">
              1
            </span>
          </button>
          <button
            type="button"
            onClick={() => setTab('history')}
            className={`py-2.5 px-3 rounded-xl text-[12.5px] font-bold transition cursor-pointer ${
              tab === 'history'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Riwayat Selesai
          </button>
        </div>

        {tab === 'active' && (
          <section className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            {/* Top gradient accent bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#F96302] via-[#1D61E7] to-[#10B981]" />

            <div className="p-4 space-y-4">
              {/* Order ID + ETA */}
              <div className="flex items-start justify-between gap-2.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10.5px] font-bold text-slate-500 uppercase tracking-wider">
                      ORDER ID
                    </span>
                    <span className="text-[13px] font-extrabold text-slate-900 tabular-nums">
                      {activeOrder.id}
                    </span>
                  </div>
                  <h2 className="mt-1 text-[16px] font-extrabold text-slate-900 leading-snug">
                    {activeOrder.title}
                  </h2>
                  <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                    <span className="px-2 py-0.5 rounded-md bg-[#FFF2E8] text-[#C2410C] text-[10px] font-bold flex items-center gap-1">
                      <Store className="w-3 h-3" />
                      {activeOrder.tags[0]}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="px-2 py-0.5 rounded-md bg-[#EFF6FF] text-[#1D61E7] text-[10px] font-bold flex items-center gap-1">
                      <Printer className="w-3 h-3" />
                      {activeOrder.tags[1]}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-[#FFF6EE] border border-orange-200/70 px-3 py-2 text-right shrink-0">
                  <div className="text-[9px] font-bold text-[#EA580C] uppercase tracking-wide">
                    ESTIMASI TIBA
                  </div>
                  <div className="text-[16px] font-extrabold text-[#F96302] tabular-nums leading-tight mt-0.5">
                    {activeOrder.etaMinutes} Menit
                  </div>
                  <div className="text-[9.5px] text-slate-600 mt-0.5">{activeOrder.etaClock}</div>
                </div>
              </div>

              {/* Stylized Live Map Card */}
              <div className="relative h-36 rounded-2xl bg-[#EEF4FF] border border-blue-100 overflow-hidden p-3">
                {/* Campus Road Grid SVG */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-55"
                  viewBox="0 0 360 150"
                  fill="none"
                >
                  <path d="M0 40 L360 40" stroke="#FFFFFF" strokeWidth="10" />
                  <path d="M0 105 L360 105" stroke="#FFFFFF" strokeWidth="8" />
                  <path d="M75 0 L75 150" stroke="#FFFFFF" strokeWidth="8" />
                  <path d="M250 0 L250 150" stroke="#FFFFFF" strokeWidth="10" />
                  <path
                    d="M72 48 Q 160 60 268 102"
                    stroke="#F96302"
                    strokeWidth="3.5"
                    strokeDasharray="6 5"
                    strokeLinecap="round"
                  />
                </svg>

                <span className="relative z-10 ml-auto w-fit px-2.5 py-1 rounded-full bg-white shadow-xs text-[10px] font-bold text-slate-800 flex items-center gap-1">
                  <Navigation className="w-3 h-3 text-[#F96302]" />
                  1.2 km dari tujuan
                </span>

                {/* Start Pin */}
                <div className="absolute left-6 top-8 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-[#1D61E7] text-white flex items-center justify-center shadow-md border-2 border-white">
                    <Printer className="w-3.5 h-3.5" />
                  </div>
                  <span className="mt-1 px-2 py-0.5 rounded bg-white/95 text-[9.5px] font-bold text-slate-800 shadow-xs">
                    Pusat Percetakan
                  </span>
                </div>

                {/* Courier Pin */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                  <div className="w-10 h-10 rounded-full bg-[#F96302] text-white flex items-center justify-center shadow-lg ring-4 ring-orange-200/80 border-2 border-white">
                    <Bike className="w-4 h-4" />
                  </div>
                  <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#F96302] text-white text-[9.5px] font-bold shadow-sm whitespace-nowrap">
                    {activeOrder.courierName} • Otw GK Lt.3
                  </span>
                </div>

                {/* Destination Pin */}
                <div className="absolute right-5 bottom-3 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md border-2 border-white">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <span className="mt-1 px-2 py-0.5 rounded bg-white/95 text-[9.5px] font-bold text-slate-800 shadow-xs">
                    Gedung GK Lt. 3
                  </span>
                </div>
              </div>

              {/* Courier Info Bar */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/70 p-3 flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 ring-2 ring-white shadow-xs">
                    <ProductThumb imageKey="avatarKurir" alt={activeOrder.courierName} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13.5px] font-extrabold text-slate-900">
                        {activeOrder.courierName}
                      </span>
                      <span className="text-[11px] font-bold text-slate-600 flex items-center gap-0.5">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        {activeOrder.courierRating}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      Kurir Kampus Kilat • <strong>{activeOrder.courierPlate}</strong>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={onOpenChatCourier}
                    aria-label="Chat kurir"
                    className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center justify-center cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onCallCourier}
                    aria-label="Telepon kurir"
                    className="w-10 h-10 rounded-full bg-[#1D61E7] text-white hover:bg-[#174EC2] flex items-center justify-center cursor-pointer shadow-xs"
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Timeline Steps */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-[13px] font-extrabold text-slate-900">
                    Progress Tahapan Pesanan
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFF2E8] text-[#C2410C] text-[10.5px] font-bold">
                    Tahap {activeOrder.currentStep} dari 5
                  </span>
                </div>

                <div className="space-y-3">
                  {activeOrder.steps.map((step, idx) => {
                    const stepNum = idx + 1;
                    const done = stepNum < activeOrder.currentStep;
                    const current = stepNum === activeOrder.currentStep;
                    const pending = stepNum > activeOrder.currentStep;

                    return (
                      <div key={step.title} className="flex items-start gap-3">
                        <div className="flex flex-col items-center shrink-0">
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center ${
                              done
                                ? 'bg-emerald-600 text-white'
                                : current
                                ? 'bg-[#F96302] text-white ring-4 ring-orange-100'
                                : 'bg-slate-100 text-slate-300'
                            }`}
                          >
                            {done ? (
                              <Check className="w-4 h-4 stroke-[3]" />
                            ) : current ? (
                              <Bike className="w-3.5 h-3.5" />
                            ) : (
                              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                            )}
                          </div>
                          {idx < activeOrder.steps.length - 1 && (
                            <div
                              className={`w-0.5 h-7 mt-1 ${
                                done
                                  ? stepNum === activeOrder.currentStep - 1
                                    ? 'bg-[#F96302]'
                                    : 'bg-emerald-600'
                                  : 'bg-slate-200'
                              }`}
                            />
                          )}
                        </div>

                        {current ? (
                          <div className="flex-1 rounded-xl border border-[#F96302]/50 bg-[#FFF8F3] p-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[12.5px] font-extrabold text-[#C2410C]">
                                  {step.title}
                                </span>
                                <span className="px-1.5 py-0.5 rounded bg-[#F96302] text-white text-[9px] font-extrabold uppercase">
                                  AKTIF
                                </span>
                              </div>
                              <span className="text-[11px] font-bold text-[#C2410C] tabular-nums">
                                {step.time}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-700 mt-1 leading-snug">
                              {step.desc}
                            </p>
                          </div>
                        ) : (
                          <div className={`flex-1 pt-0.5 ${pending ? 'opacity-50' : ''}`}>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[12.5px] font-bold text-slate-900">
                                {step.title}
                              </span>
                              <span className="text-[11px] text-slate-500 tabular-nums">
                                {step.time}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                              {step.desc}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Pesanan Sebelumnya */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-[16px] font-extrabold text-slate-900">Pesanan Sebelumnya</h2>
              <span className="px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-600 text-[10px] font-bold">
                Riwayat
              </span>
            </div>
            <button
              type="button"
              onClick={() => setTab('history')}
              className="text-[12px] font-bold text-[#1D61E7] flex items-center gap-0.5 cursor-pointer"
            >
              Lihat Semua
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {orderHistory.map((ord) =>
            !ord.compact ? (
              <div
                key={ord.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10.5px] text-slate-500">{ord.date}</div>
                      <h3 className="text-[14px] font-extrabold text-slate-900 truncate">
                        {ord.title}
                      </h3>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-bold shrink-0">
                    ✓ {ord.status}
                  </span>
                </div>

                <div className="border-t border-b border-slate-100 py-2.5 space-y-1.5">
                  {ord.items.map((it) => (
                    <div
                      key={it.name}
                      className="flex items-center justify-between text-[11.5px] text-slate-600"
                    >
                      <span className="truncate pr-2">• {it.name}</span>
                      <span className="font-bold text-slate-800 tabular-nums shrink-0">
                        {formatRupiah(it.price)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10.5px] text-slate-500">Total Pembayaran</div>
                    <div className="text-[16px] font-extrabold text-slate-900 tabular-nums">
                      {formatRupiah(ord.total)}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenInvoice(ord)}
                      className="px-3 py-2 rounded-xl border border-slate-200 text-slate-800 text-[12px] font-bold flex items-center gap-1 hover:bg-slate-50 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Faktur
                    </button>
                    <button
                      type="button"
                      onClick={() => onReorder(ord)}
                      className="px-3.5 py-2 rounded-xl bg-[#F96302] hover:bg-[#E55800] text-white text-[12px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Pesan Lagi
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                key={ord.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3.5 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[13.5px] font-extrabold text-slate-900 truncate">
                      {ord.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 truncate">{ord.date}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onReorder(ord)}
                  className="text-[12px] font-extrabold text-[#F96302] flex items-center gap-0.5 hover:underline cursor-pointer shrink-0"
                >
                  Ulangi
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )
          )}
        </section>
      </div>
    </div>
  );
};
