import React from 'react';
import {
  Bell,
  ShoppingBag,
  Search,
  SlidersHorizontal,
  Bike,
  Navigation,
  MapPin,
  ChevronRight,
  Printer,
  Copy,
  BookOpen,
  Layers,
  Frame,
  Plus,
  ShoppingCart,
  Network,
  Zap,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import type { ActiveOrder, Product, ScreenId, UserProfile } from '../types';
import {
  HOME_POPULAR_PRODUCTS,
  LEM_FOX_PRODUCT,
  formatRupiah,
} from '../data/mockData';
import { ProductThumb } from '../components/ProductThumb';

interface BerandaPageProps {
  user: UserProfile;
  activeOrder: ActiveOrder;
  cartCount: number;
  promoClaimed: boolean;
  onClaimPromo: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  onNavigate: (screen: ScreenId) => void;
  onAddProduct: (product: Product) => void;
  onOpenNotifications: () => void;
}

export const BerandaPage: React.FC<BerandaPageProps> = ({
  user,
  activeOrder,
  cartCount,
  promoClaimed,
  onClaimPromo,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onNavigate,
  onAddProduct,
  onOpenNotifications,
}) => {
  const quickServices: {
    id: ScreenId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    tint: string;
    iconColor: string;
  }[] = [
    {
      id: 'belanja',
      label: 'Belanja ATK',
      icon: ShoppingBag,
      tint: 'bg-[#FFF2E8]',
      iconColor: 'text-[#F96302]',
    },
    {
      id: 'print',
      label: 'Print',
      icon: Printer,
      tint: 'bg-[#EFF6FF]',
      iconColor: 'text-[#1D61E7]',
    },
    {
      id: 'fotokopi',
      label: 'Fotokopi',
      icon: Copy,
      tint: 'bg-[#FFF2E8]',
      iconColor: 'text-[#F96302]',
    },
    {
      id: 'jilid',
      label: 'Jilid',
      icon: BookOpen,
      tint: 'bg-[#EFF6FF]',
      iconColor: 'text-[#1D61E7]',
    },
    {
      id: 'laminating',
      label: 'Laminating',
      icon: Layers,
      tint: 'bg-[#FFF2E8]',
      iconColor: 'text-[#F96302]',
    },
    {
      id: 'banner',
      label: 'Cetak Banner & Poster',
      icon: Frame,
      tint: 'bg-[#EFF6FF]',
      iconColor: 'text-[#1D61E7]',
    },
  ];

  return (
    <div className="pb-6">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#F96302] flex items-center justify-center shadow-sm shadow-orange-500/20">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-[19px] font-extrabold text-[#F96302] leading-none tracking-tight">
              Kelar.in
            </div>
            <div className="text-[9.5px] font-extrabold text-[#1D61E7] tracking-wider uppercase mt-0.5">
              CAMPUS EXPRESS
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Notifikasi"
            className="relative w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            <Bell className="w-[18px] h-[18px]" />
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#F96302] ring-2 ring-white" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('keranjang')}
            aria-label="Keranjang Belanja"
            className="relative w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F96302] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* Greeting Row */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative shrink-0">
              <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-white shadow-sm">
                <ProductThumb imageKey="avatarDimas" alt={user.name} />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#1D61E7] border-2 border-white flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-white" />
              </div>
            </div>
            <div className="min-w-0">
              <h1 className="text-[18px] font-extrabold text-slate-900 truncate leading-snug">
                Hai, {user.firstName}! 👋
              </h1>
              <p className="text-[12px] text-slate-500 truncate">
                Mahasiswa {user.faculty} • {user.campus}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('profil')}
            className="px-3 py-1.5 rounded-full bg-[#EFF6FF] border border-blue-100 text-[#1D61E7] text-[11px] font-bold flex items-center gap-1 shrink-0 hover:bg-blue-100/70 transition cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            VIP Kilat
          </button>
        </div>

        {/* Search Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit();
          }}
          className="relative flex items-center bg-white rounded-2xl border border-slate-200/80 shadow-xs px-3.5 h-12"
        >
          <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari ATK, print skripsi, bahan maket..."
            className="w-full text-[13px] text-slate-800 placeholder:text-slate-400 bg-transparent focus:outline-none"
          />
          <button
            type="button"
            onClick={onSearchSubmit}
            aria-label="Filter pencarian"
            className="w-9 h-9 -mr-1 rounded-xl flex items-center justify-center text-[#F96302] hover:bg-orange-50 transition cursor-pointer shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </form>

        {/* Active Order Tracking Card */}
        <div className="bg-white rounded-2xl border border-slate-200/70 shadow-xs p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#FFF2E8] flex items-center justify-center text-[#F96302] shrink-0">
                <Bike className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[14px] font-bold text-slate-900">
                    Pesanan {activeOrder.id}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#F96302]" />
                </div>
                <p className="text-[12px] text-slate-500 truncate">{activeOrder.shortSummary}</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#FFF2E8] text-[#EA580C] text-[10.5px] font-bold shrink-0">
              Kurir Aktif
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between text-[12px]">
            <span className="flex items-center gap-1.5 font-bold text-[#1D61E7]">
              <Navigation className="w-3.5 h-3.5" />
              Sedang Diantar Kurir 🛵
            </span>
            <span className="font-bold text-[#F96302] tabular-nums">
              {activeOrder.etaMinutes} mnt lagi
            </span>
          </div>

          <div className="mt-2 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1D61E7] via-[#8B5CF6] to-[#F96302] transition-all duration-500"
              style={{ width: `${(activeOrder.currentStep / 5) * 100}%` }}
            />
          </div>

          <div className="mt-2.5 flex items-center justify-between text-[12px]">
            <span className="flex items-center gap-1 text-slate-600 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              {activeOrder.destination}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('riwayat')}
              className="flex items-center gap-0.5 font-bold text-[#1D61E7] hover:underline cursor-pointer py-1"
            >
              Lacak Posisi
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Promo Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FF6B00] via-[#EB5700] to-[#AE3600] p-4 text-white shadow-sm">
          <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-extrabold tracking-wide uppercase">
                PROMO MAHASISWA
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#34D399] text-slate-900 text-[10px] font-extrabold">
                Diskon 30%
              </span>
            </div>

            <h2 className="mt-2.5 text-[18px] font-extrabold leading-snug">
              Paket Skripsi & Project Hemat
            </h2>
            <p className="mt-1 text-[12px] text-white/90 leading-relaxed max-w-[92%]">
              Free Ongkir seputar kampus tanpa minimum order untuk tugas mendadak.
            </p>

            <div className="mt-3.5 flex items-center justify-between">
              <button
                type="button"
                onClick={onClaimPromo}
                className={`px-4 py-2 rounded-xl text-[12px] font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs ${
                  promoClaimed
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-white text-[#EA580C] hover:bg-orange-50'
                }`}
              >
                {promoClaimed ? 'Promo Diklaim ✓' : 'Klaim Promo'}
                {!promoClaimed && <ArrowRight className="w-3.5 h-3.5" />}
              </button>
              <span className="text-[11px] text-white/85 font-medium">Sisa 3 hari lagi</span>
            </div>
          </div>
        </div>

        {/* Layanan Cepat */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[16px] font-extrabold text-slate-900">Layanan Cepat</h2>
            <button
              type="button"
              onClick={() => onNavigate('cetak')}
              className="text-[12px] font-bold text-[#1D61E7] hover:underline cursor-pointer py-1"
            >
              Lihat Semua
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {quickServices.map((svc) => {
              const Icon = svc.icon;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => onNavigate(svc.id)}
                  className="bg-white rounded-2xl border border-slate-200/70 shadow-xs p-3 flex flex-col items-center justify-center text-center hover:border-[#F96302]/40 hover:shadow-sm active:scale-[0.98] transition cursor-pointer min-h-[104px]"
                >
                  <div
                    className={`w-11 h-11 rounded-2xl ${svc.tint} ${svc.iconColor} flex items-center justify-center mb-2`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[12px] font-bold text-slate-800 leading-tight">
                    {svc.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Rekomendasi Populer */}
        <section className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[16px] font-extrabold text-slate-900">Rekomendasi Populer</h2>
              <p className="text-[11.5px] text-slate-500">
                Paling sering dipesan anak kampus hari ini
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#FFF2E8] text-[#EA580C] text-[10.5px] font-bold shrink-0">
              Hot Deal 🔥
            </span>
          </div>

          {/* 2-col cards */}
          <div className="grid grid-cols-2 gap-3">
            {HOME_POPULAR_PRODUCTS.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200/70 shadow-xs p-2.5 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-28 rounded-xl overflow-hidden bg-slate-100">
                    <ProductThumb imageKey={item.imageKey} alt={item.name} />
                    {item.badge && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-slate-900/80 text-white text-[10px] font-bold">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="mt-2.5">
                    <div className="text-[10.5px] font-bold text-[#1D61E7]">{item.tag}</div>
                    <h3 className="text-[13px] font-bold text-slate-900 truncate mt-0.5">
                      {item.shortName || item.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 truncate">{item.spec}</p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[14px] font-extrabold text-[#F96302] tabular-nums">
                    {formatRupiah(item.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddProduct(item)}
                    aria-label={`Tambah ${item.name} ke keranjang`}
                    className="w-8 h-8 rounded-xl bg-[#F96302] hover:bg-[#E55800] text-white flex items-center justify-center active:scale-95 transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Horizontal Print Laser Card */}
          <div className="bg-white rounded-2xl border border-slate-200/70 shadow-xs p-3 flex items-center gap-3">
            <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
              <ProductThumb imageKey="printLaser" alt="Print Laser Warna" />
              <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-[#1D61E7] text-white text-[9.5px] font-bold">
                High-Res
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10.5px] font-bold text-[#1D61E7]">Dokumen Digital</span>
                <span className="px-2 py-0.5 rounded-full bg-[#A7F3D0] text-emerald-950 text-[9.5px] font-bold">
                  Kilat 10 Menit
                </span>
              </div>
              <h3 className="text-[14px] font-extrabold text-slate-900 mt-0.5">
                Print Laser Warna
              </h3>
              <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
                Tinta anti-luntur, cocok proposal & skripsi
              </p>
              <div className="mt-2 flex items-end justify-between gap-2">
                <div>
                  <div className="text-[10.5px] text-slate-400 line-through tabular-nums">
                    Rp1.500
                  </div>
                  <div className="text-[12.5px] font-extrabold text-[#F96302] tabular-nums">
                    Mulai Rp1.000<span className="text-[10.5px] font-medium text-slate-500">/lbr</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('print')}
                  className="px-3 py-2 rounded-xl bg-[#1D61E7] hover:bg-[#174EC2] text-white text-[11.5px] font-bold flex items-center gap-1 active:scale-95 transition cursor-pointer shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" />
                  + Cetak
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Lem Fox Card */}
          <div className="bg-white rounded-2xl border border-slate-200/70 shadow-xs p-3 flex items-center gap-3">
            <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
              <ProductThumb imageKey={LEM_FOX_PRODUCT.imageKey} alt={LEM_FOX_PRODUCT.name} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10.5px] font-bold text-[#1D61E7]">{LEM_FOX_PRODUCT.tag}</div>
              <h3 className="text-[14px] font-extrabold text-slate-900 mt-0.5 truncate">
                {LEM_FOX_PRODUCT.name}
              </h3>
              <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
                {LEM_FOX_PRODUCT.spec}
              </p>
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <span className="text-[14px] font-extrabold text-[#F96302] tabular-nums">
                  {formatRupiah(LEM_FOX_PRODUCT.price)}
                </span>
                <button
                  type="button"
                  onClick={() => onAddProduct(LEM_FOX_PRODUCT)}
                  className="px-3 py-2 rounded-xl bg-[#F96302] hover:bg-[#E55800] text-white text-[11.5px] font-bold flex items-center gap-1 active:scale-95 transition cursor-pointer shrink-0"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  + Keranjang
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Drop Point Card */}
        <button
          type="button"
          onClick={() => onNavigate('riwayat')}
          className="w-full rounded-2xl bg-[#EFF6FF] border border-blue-100 p-3.5 flex items-center justify-between gap-3 text-left hover:bg-blue-100/60 transition cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white text-[#1D61E7] flex items-center justify-center shadow-xs shrink-0">
              <Network className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-bold text-slate-900">
                Kelar.in Drop Point Terdekat
              </div>
              <div className="text-[11.5px] text-slate-600 truncate">
                Lobi Gedung Engineering Center UI (Lantai 1)
              </div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
        </button>
      </div>
    </div>
  );
};
