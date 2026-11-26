import React from 'react';
import {
  GraduationCap,
  Bell,
  Settings,
  CheckCircle2,
  Pencil,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Star,
  ArrowRight,
  Wallet,
  Plus,
  PiggyBank,
  ReceiptText,
  Printer,
  Lock,
  HelpCircle,
  Headphones,
  Info,
  LogOut,
} from 'lucide-react';
import type { DeliveryLocation, OrderHistoryItem, ScreenId, UserProfile } from '../types';
import { formatRupiah } from '../data/mockData';
import { ProductThumb } from '../components/ProductThumb';

interface ProfilPageProps {
  user: UserProfile;
  location: DeliveryLocation;
  lastCompletedOrder: OrderHistoryItem;
  onNavigate: (screen: ScreenId) => void;
  onEditProfile: () => void;
  onRedeemKoin: () => void;
  onTopUp: () => void;
  onOpenNotifications: () => void;
  onShowInfo: (title: string, body: string) => void;
  onLogout: () => void;
}

export const ProfilPage: React.FC<ProfilPageProps> = ({
  user,
  location,
  lastCompletedOrder,
  onNavigate,
  onEditProfile,
  onRedeemKoin,
  onTopUp,
  onOpenNotifications,
  onShowInfo,
  onLogout,
}) => {
  const menuRows = [
    {
      icon: ReceiptText,
      iconBg: 'bg-[#EFF6FF] text-[#1D61E7]',
      title: 'Riwayat Pesanan',
      desc: 'Daftar lengkap nota, invoice, & dokumen dicetak',
      onClick: () => onNavigate('riwayat'),
    },
    {
      icon: Lock,
      iconBg: 'bg-slate-100 text-slate-600',
      title: 'Pengaturan Privasi',
      desc: 'Keamanan akun, kerahasiaan berkas & data cetak',
      onClick: () =>
        onShowInfo(
          'Pengaturan Privasi',
          'Seluruh file PDF tugas & skripsi yang diunggah otomatis terenkripsi dan dihapus dari server gerai 24 jam setelah pesanan selesai.'
        ),
    },
    {
      icon: HelpCircle,
      iconBg: 'bg-emerald-50 text-emerald-700',
      title: 'Pusat Bantuan',
      desc: 'FAQ cetak kilat, batas ukuran file, & panduan kurir',
      onClick: () =>
        onShowInfo(
          'Pusat Bantuan Kelar.in',
          'Ukuran file maksimal 250MB (PDF/TIFF/DOCX). Pemesanan sebelum pukul 16.00 WIB diproses dan diantar di hari yang sama ke area kampus UI Depok.'
        ),
    },
    {
      icon: Headphones,
      iconBg: 'bg-[#FFF2E8] text-[#F96302]',
      title: 'Hubungi Kami',
      desc: 'WhatsApp & CS Gerai Kampus siaga 24 jam',
      onClick: () =>
        onShowInfo(
          'Hubungi Gerai Kampus',
          'WhatsApp CS Kelar.in: +62 811-9000-8821 (Siaga 24 jam untuk revisi mendadak & pengiriman studio).'
        ),
    },
    {
      icon: Info,
      iconBg: 'bg-[#EFF6FF] text-[#1D61E7]',
      title: 'Tentang Aplikasi',
      desc: 'Kelar.in v2.4.0 • Solusi Lembur Cepat Mahasiswa',
      onClick: () =>
        onShowInfo(
          'Tentang Kelar.in',
          'Kelar.in Campus Express v2.4.0 — Aplikasi terpadu kebutuhan cetak kilat, fotokopi, jilid skripsi, laminating, dan belanja alat maket mahasiswa.'
        ),
    },
  ];

  return (
    <div className="pb-6">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#FFF2E8] text-[#F96302] flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[17px] font-extrabold text-slate-900 leading-none">Kelar.in</div>
            <div className="text-[9.5px] font-extrabold text-[#1D61E7] tracking-wider uppercase mt-1">
              STUDENT PROFILE
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Notifikasi"
            className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
          >
            <Bell className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onEditProfile}
            aria-label="Pengaturan profil"
            className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="px-4 pt-4 space-y-3.5">
        {/* Profile Identity Card */}
        <section className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-4 space-y-3.5">
          <div className="flex items-start gap-3">
            <div className="relative shrink-0">
              <div className="w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-orange-100">
                <ProductThumb imageKey="avatarDimas" alt={user.name} />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#F96302] border-2 border-white flex items-center justify-center text-white">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h1 className="text-[17px] font-extrabold text-slate-900 leading-tight truncate">
                  {user.name}
                </h1>
                <button
                  type="button"
                  onClick={onEditProfile}
                  className="px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[10.5px] font-bold flex items-center gap-1 shrink-0 hover:bg-blue-100 transition cursor-pointer"
                >
                  <Pencil className="w-3 h-3" />
                  Ubah Profil
                </button>
              </div>
              <p className="text-[11.5px] text-slate-500 mt-0.5">
                {user.faculty} • {user.semester} (NIM {user.nim})
              </p>

              <div className="mt-2 space-y-1 text-[11.5px] text-slate-600">
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#1D61E7] shrink-0" />
                  <span className="tabular-nums">{user.phone}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#F96302] shrink-0" />
                  <span className="truncate">{user.email}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/70 p-3 flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5 min-w-0">
              <MapPin className="w-4 h-4 text-[#1D61E7] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[12px] font-bold text-slate-900">Alamat Pengiriman</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#1D61E7] text-white text-[9px] font-extrabold uppercase">
                    ALAMAT UTAMA
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                  {location.title}, {location.detail}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('keranjang')}
              className="text-[11.5px] font-bold text-[#1D61E7] flex items-center gap-0.5 shrink-0 cursor-pointer"
            >
              Kelola
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Koin Kelar Banner */}
        <section className="rounded-2xl bg-gradient-to-r from-[#FFEDE0] to-[#FFE0CC] border border-orange-200/70 p-3.5 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#F96302] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Star className="w-5 h-5 fill-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-baseline gap-1.5">
                <span className="text-[18px] font-extrabold text-slate-900 tabular-nums">
                  {user.koinKelar.toLocaleString('id-ID')}
                </span>
                <span className="text-[12px] font-bold text-slate-800">Koin Kelar</span>
              </div>
              <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-[#F96302] text-white text-[10px] font-bold">
                Bisa Ditukar Diskon Cetak
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onRedeemKoin}
            className="px-3.5 py-2 rounded-full bg-white text-[#EA580C] text-[12px] font-extrabold flex items-center gap-1 shadow-xs hover:bg-orange-50 cursor-pointer shrink-0"
          >
            Tukar
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </section>

        {/* KelarPay Wallet Card */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#1D61E7] flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-slate-500">Dompet Mahasiswa</div>
                <div className="text-[16px] font-extrabold text-slate-900 tabular-nums">
                  KelarPay: {formatRupiah(user.kelarPay)}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onTopUp}
              className="px-3.5 py-2 rounded-full bg-[#1D61E7] hover:bg-[#174EC2] text-white text-[12px] font-bold flex items-center gap-1 cursor-pointer shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Top Up
            </button>
          </div>

          <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11.5px]">
            <span className="flex items-center gap-1.5 text-slate-600">
              <PiggyBank className="w-4 h-4 text-emerald-600" />
              Total Hemat Ongkir:{' '}
              <strong className="text-emerald-700 tabular-nums">
                {formatRupiah(user.savedShipping)}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => onNavigate('riwayat')}
              className="font-bold text-[#1D61E7] flex items-center gap-0.5 cursor-pointer"
            >
              Riwayat Transaksi
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Riwayat Pesanan Ringkas */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-extrabold text-slate-900 flex items-center gap-2">
              <ReceiptText className="w-4 h-4 text-[#F96302]" />
              Riwayat Pesanan
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[10.5px] font-bold">
              14 Selesai
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('riwayat')}
            className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200/70 p-3 flex items-center justify-between gap-2 text-left hover:bg-slate-100/70 transition cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <Printer className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-extrabold text-slate-900 truncate">
                  {lastCompletedOrder.title}
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {lastCompletedOrder.date}
                </div>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10.5px] font-bold shrink-0">
              {lastCompletedOrder.status}
            </span>
          </button>
        </section>

        {/* Pengaturan & Layanan Akun */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4">
          <h2 className="text-[15px] font-extrabold text-slate-900 mb-2">
            Pengaturan & Layanan Akun
          </h2>

          <div className="divide-y divide-slate-100">
            {menuRows.map((row) => {
              const Icon = row.icon;
              return (
                <button
                  key={row.title}
                  type="button"
                  onClick={row.onClick}
                  className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50/70 rounded-xl px-1 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${row.iconBg}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-bold text-slate-900">{row.title}</div>
                      <div className="text-[11px] text-slate-500 leading-snug">{row.desc}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              );
            })}
          </div>
        </section>

        {/* Logout */}
        <button
          type="button"
          onClick={onLogout}
          className="w-full h-12 rounded-2xl bg-white border border-red-200 text-red-600 text-[13.5px] font-extrabold flex items-center justify-center gap-2 hover:bg-red-50 transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Keluar dari Akun
        </button>

        <footer className="text-center pt-1 pb-2 text-[10.5px] text-slate-400 space-y-0.5">
          <div>Kelar.in App v2.4.0 (Campus Edition - UI Depok)</div>
          <div>Solusi Lembur Cepat Mahasiswa © 2025</div>
        </footer>
      </div>
    </div>
  );
};
