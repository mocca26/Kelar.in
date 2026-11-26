import React, { useState } from 'react';
import {
  ShieldCheck,
  FileText,
  Crop,
  Minus,
  Plus,
  Info,
  Zap,
  ShoppingCart,
  CreditCard,
  Image as ImageIcon,
  Ruler,
} from 'lucide-react';
import type { CartPrintItem } from '../types';
import { formatRupiah } from '../data/mockData';
import { ServiceHeader } from '../components/ServiceHeader';

interface LaminatingPageProps {
  onBack: () => void;
  onAddPrintItem: (item: Omit<CartPrintItem, 'id' | 'selected'>) => void;
  onShowHelp: (title: string, body: string) => void;
}

export const LaminatingPage: React.FC<LaminatingPageProps> = ({
  onBack,
  onAddPrintItem,
  onShowHelp,
}) => {
  const [handover, setHandover] = useState<'print-order' | 'physical'>('print-order');
  const [size, setSize] = useState<'ktp' | 'a5' | 'a4' | 'f4' | 'a3'>('a4');
  const [plastic, setPlastic] = useState<'glossy' | 'doff' | 'cold'>('glossy');
  const [cutMode, setCutMode] = useState<'round' | 'margin'>('round');
  const [sheets, setSheets] = useState(1);
  const [note, setNote] = useState('');

  const sizeMap = {
    ktp: { label: 'KTP / ID Card / KTM', dim: '5.4 x 8.6 cm', price: 2000 },
    a5: { label: 'Foto / A5 Presisi', dim: '14.8 x 21 cm', price: 3500 },
    a4: { label: 'Ukuran A4 Standar Piagam/Sertifikat', dim: '21.0 x 29.7 cm', price: 5000 },
    f4: { label: 'F4 / Folio Resmi', dim: '21.5 x 33 cm', price: 6000 },
    a3: { label: 'A3 Arsitektur/Poster', dim: '29.7 x 42 cm', price: 10000 },
  };
  const plasticExtra = { glossy: 0, doff: 1000, cold: 500 };

  const totalPrice = (sizeMap[size].price + plasticExtra[plastic]) * sheets;

  const handleSubmit = () => {
    const plasticName =
      plastic === 'glossy'
        ? 'Laminasi Panas Glossy'
        : plastic === 'doff'
        ? 'Laminasi Panas Doff'
        : 'Laminasi Dingin';
    onAddPrintItem({
      serviceType: 'laminating',
      fileName:
        handover === 'print-order'
          ? `Laminating_${size.toUpperCase()}_PesananPrint`
          : `Laminating_${size.toUpperCase()}_BerkasFisik`,
      specs: [
        `${sheets} Lembar`,
        sizeMap[size].dim,
        plasticName,
        cutMode === 'round' ? 'Sudut Bulat' : 'Potong Pas Margin',
      ],
      pagesSummary: `${sheets} Lembar`,
      price: totalPrice,
    });
  };

  return (
    <div className="pb-24">
      <ServiceHeader
        title="Layanan Laminating"
        subtitle="Pelindung Dokumen, Sertifikat & ID Card"
        onBack={onBack}
        onHelp={() =>
          onShowHelp(
            'Layanan Laminating',
            'Gunakan Laminasi Dingin / Seal Tipis untuk kertas thermal, struk, atau sertifikat berhologram agar tidak menghitam terkena panas.'
          )
        }
      />

      <div className="px-4 pt-4 space-y-4">
        {/* Top Info Card */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3.5 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFF2E8] text-[#F96302] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-[13.5px] font-extrabold text-slate-900">
              Pengerjaan Rapi & Anti-Gelembung
            </h2>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
              Mesin roll panas presisi tinggi, siap kirim instan ke kampus & kosan.
            </p>
          </div>
        </div>

        {/* 1. Metode Penyerahan Dokumen */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[13.5px] font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-1.5 h-4 rounded-full bg-[#F96302]" />
              1. Metode Penyerahan Dokumen
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[10.5px] font-bold">
              Wajib dipilih
            </span>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => setHandover('print-order')}
              className={`w-full rounded-2xl border p-3.5 flex items-start gap-2.5 text-left transition cursor-pointer ${
                handover === 'print-order'
                  ? 'border-[#1D61E7] bg-white ring-1 ring-[#1D61E7]'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <span
                className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  handover === 'print-order' ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                }`}
              >
                {handover === 'print-order' && <span className="w-2 h-2 rounded-full bg-white" />}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-extrabold text-slate-900 leading-snug">
                    Laminasi Dokumen dari Pesanan Print Saya
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[9.5px] font-bold shrink-0">
                    Paling Praktis
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                  Gabungkan langsung dengan file tugas/sertifikat yang Anda upload di sesi cetak
                  Kelar.in.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setHandover('physical')}
              className={`w-full rounded-2xl border p-3.5 flex items-start gap-2.5 text-left transition cursor-pointer ${
                handover === 'physical'
                  ? 'border-[#1D61E7] bg-white ring-1 ring-[#1D61E7]'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <span
                className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  handover === 'physical' ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                }`}
              >
                {handover === 'physical' && <span className="w-2 h-2 rounded-full bg-white" />}
              </span>
              <div>
                <div className="text-[13px] font-extrabold text-slate-900 leading-snug">
                  Saya Serahkan Berkas Fisik ke Kurir/Drop Point
                </div>
                <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                  Dokumen sudah dicetak (KTP, ijazah asli, foto). Serahkan ke driver atau loket
                  kampus Kelar.in.
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* 2. Ukuran Dokumen Laminating */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[13.5px] font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-1.5 h-4 rounded-full bg-[#F96302]" />
              2. Ukuran Dokumen Laminating
            </h2>
            <span className="text-[11px] text-slate-500 font-medium">A4 Standar</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {(
              [
                { id: 'ktp', icon: CreditCard },
                { id: 'a5', icon: ImageIcon },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const info = sizeMap[item.id];
              const active = size === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSize(item.id)}
                  className={`rounded-2xl border p-3 text-left transition cursor-pointer ${
                    active
                      ? 'border-[#1D61E7] bg-white ring-1 ring-[#1D61E7]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-slate-500 mb-2">
                    <Icon className="w-4 h-4" />
                    <span className="text-[10.5px] font-medium tabular-nums">{info.dim}</span>
                  </div>
                  <div className="text-[12.5px] font-extrabold text-slate-900 leading-snug">
                    {info.label}
                  </div>
                  <div className="mt-1.5 text-[13px] font-extrabold text-[#B45309] tabular-nums">
                    {formatRupiah(info.price)}
                    <span className="text-[10px] font-normal text-slate-500">/lbr</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Full width A4 Populer */}
          <button
            type="button"
            onClick={() => setSize('a4')}
            className={`mt-2.5 relative w-full rounded-2xl border p-3.5 text-left transition cursor-pointer ${
              size === 'a4'
                ? 'border-[#1D61E7] bg-white ring-1 ring-[#1D61E7]'
                : 'border-slate-200 bg-white'
            }`}
          >
            <span className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full bg-[#F96302] text-white text-[9.5px] font-bold">
              ★ Paling Populer
            </span>
            <div className="flex items-center justify-between text-[#1D61E7] mb-1.5">
              <FileText className="w-5 h-5" />
              <span className="text-[11px] font-bold text-slate-700 tabular-nums">
                {sizeMap.a4.dim}
              </span>
            </div>
            <div className="text-[13.5px] font-extrabold text-slate-900">
              {sizeMap.a4.label}
            </div>
            <div className="mt-1 flex items-end justify-between gap-2">
              <p className="text-[11px] text-slate-500 leading-snug">
                Ketebalan pas untuk berkas kelulusan & tugas akhir
              </p>
              <span className="text-[15px] font-extrabold text-[#B45309] tabular-nums shrink-0">
                Rp5.000<span className="text-[10.5px] font-normal text-slate-500">/lbr</span>
              </span>
            </div>
          </button>

          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            {(
              [
                { id: 'f4', icon: FileText },
                { id: 'a3', icon: Ruler },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const info = sizeMap[item.id];
              const active = size === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSize(item.id)}
                  className={`rounded-2xl border p-3 text-left transition cursor-pointer ${
                    active
                      ? 'border-[#1D61E7] bg-white ring-1 ring-[#1D61E7]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-slate-500 mb-2">
                    <Icon className="w-4 h-4" />
                    <span className="text-[10.5px] font-medium tabular-nums">{info.dim}</span>
                  </div>
                  <div className="text-[12.5px] font-extrabold text-slate-900 leading-snug">
                    {info.label}
                  </div>
                  <div className="mt-1.5 text-[13px] font-extrabold text-[#B45309] tabular-nums">
                    {formatRupiah(info.price)}
                    <span className="text-[10px] font-normal text-slate-500">/lbr</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. Jenis Plastik Laminating */}
        <section>
          <h2 className="text-[13.5px] font-extrabold text-slate-900 flex items-center gap-2 mb-2.5">
            <span className="w-1.5 h-4 rounded-full bg-[#F96302]" />
            3. Jenis Plastik Laminating
          </h2>

          <div className="space-y-2.5">
            {(
              [
                {
                  id: 'glossy',
                  title: 'Laminasi Panas Glossy',
                  badge: 'Standar',
                  badgeClass: 'bg-slate-100 text-slate-700',
                  desc: 'Mengkilap jernih, tahan air maksimal, kaku standar 100 micron. Warna dokumen tampak lebih kontras cerah.',
                },
                {
                  id: 'doff',
                  title: 'Laminasi Panas Doff / Matte',
                  badge: '+Rp1.000/lbr',
                  badgeClass: 'bg-[#FFEFE5] text-[#C2410C]',
                  desc: 'Anti-pantulan cahaya studio/lampu, tekstur halus elegan, bebas bekas sidik jari tangan.',
                },
                {
                  id: 'cold',
                  title: 'Laminasi Dingin / Seal Tipis',
                  badge: '+Rp500/lbr',
                  badgeClass: 'bg-[#FFEFE5] text-[#C2410C]',
                  desc: 'Khusus bahan sensitif panas (kertas thermal, tinta khusus, sertifikat berhologram tanpa risiko keriput).',
                },
              ] as const
            ).map((opt) => {
              const active = plastic === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPlastic(opt.id)}
                  className={`w-full rounded-2xl border p-3.5 flex items-start gap-2.5 text-left transition cursor-pointer ${
                    active
                      ? 'border-[#1D61E7] bg-white ring-1 ring-[#1D61E7]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      active ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                    }`}
                  >
                    {active && <span className="w-2 h-2 rounded-full bg-white" />}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-extrabold text-slate-900">{opt.title}</span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${opt.badgeClass}`}
                      >
                        {opt.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">{opt.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Opsi Pemotongan & Finishing */}
        <section>
          <h2 className="text-[13.5px] font-extrabold text-slate-900 flex items-center gap-2 mb-2.5">
            <span className="w-1.5 h-4 rounded-full bg-[#F96302]" />
            4. Opsi Pemotongan & Finishing
          </h2>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setCutMode('round')}
              className={`rounded-2xl border p-3 text-left transition cursor-pointer ${
                cutMode === 'round'
                  ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-7 h-7 rounded-lg border-2 border-dashed border-[#1D61E7]" />
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    cutMode === 'round' ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                  }`}
                >
                  {cutMode === 'round' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
              </div>
              <div className="text-[12.5px] font-extrabold text-slate-900">Sudut Bulat (Round)</div>
              <p className="text-[10.5px] text-slate-500 mt-0.5 leading-snug">
                Ujung tumpul rapi, aman & tidak menusuk kantong/map.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setCutMode('margin')}
              className={`rounded-2xl border p-3 text-left transition cursor-pointer ${
                cutMode === 'margin'
                  ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Crop className="w-5 h-5 text-amber-700" />
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    cutMode === 'margin' ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                  }`}
                >
                  {cutMode === 'margin' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
              </div>
              <div className="text-[12.5px] font-extrabold text-slate-900">Potong Pas Margin</div>
              <p className="text-[10.5px] text-slate-500 mt-0.5 leading-snug">
                Sisi lurus simetris dengan sisa pinggiran seal 3mm.
              </p>
            </button>
          </div>
        </section>

        {/* 5. Jumlah Lembar */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-[13.5px] font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-1.5 h-4 rounded-full bg-[#F96302]" />
              5. Jumlah Lembar
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Jumlah total dokumen yang hendak diproses
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSheets((s) => Math.max(1, s - 1))}
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-6 text-center text-[15px] font-extrabold tabular-nums">
              {sheets}
            </span>
            <button
              type="button"
              onClick={() => setSheets((s) => s + 1)}
              className="w-9 h-9 rounded-full bg-[#1D61E7] text-white flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 6. Catatan Tambahan */}
        <section>
          <h2 className="text-[13.5px] font-extrabold text-slate-900 flex items-center gap-2 mb-2">
            <span className="w-1.5 h-4 rounded-full bg-[#F96302]" />
            6. Catatan Tambahan
          </h2>
          <textarea
            rows={3}
            maxLength={200}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Contoh: Sertifikat asli jangan sampai bergelembung ya kak, harap hati-hati pada stempel basah."
            className="w-full rounded-2xl border border-slate-200 bg-white p-3.5 text-[12px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1D61E7] resize-none"
          />
          <div className="mt-1 flex items-center justify-between text-[10.5px] text-slate-500">
            <span>Opsional</span>
            <span className="tabular-nums">Maks. {note.length}/200 karakter</span>
          </div>
        </section>

        {/* Tips Mahasiswa */}
        <div className="rounded-2xl bg-[#EFF6FF] border border-blue-100 p-3.5 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#1D61E7] shrink-0 mt-0.5" />
          <p className="text-[11px] text-slate-700 leading-relaxed">
            <strong className="text-slate-900">Tips Mahasiswa:</strong> Sertifikat lomba atau ijazah
            disarankan memilih tipe <strong>Laminasi Panas Doff</strong> agar hasil foto dan scan
            scanner tidak memantul berkilau.
          </p>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 mt-6 flex items-center justify-between gap-3 shadow-[0_-6px_20px_rgba(15,23,42,0.06)]">
        <div>
          <div className="text-[10.5px] text-slate-500">Estimasi Total</div>
          <div className="text-[20px] font-extrabold text-slate-900 tabular-nums leading-tight">
            {formatRupiah(totalPrice)}
          </div>
          <div className="text-[10.5px] font-bold text-emerald-700 flex items-center gap-1">
            <Zap className="w-3 h-3 fill-current" />
            Selesai ±20 Menit
          </div>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="px-5 py-3 rounded-2xl bg-[#F96302] hover:bg-[#E55800] text-white text-[13px] font-extrabold flex items-center gap-2 shadow-md shadow-orange-500/20 active:scale-95 transition cursor-pointer shrink-0"
        >
          <ShoppingCart className="w-4 h-4" />
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
};
