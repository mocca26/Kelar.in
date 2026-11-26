import React, { useRef, useState } from 'react';
import {
  Upload,
  Truck,
  FileText,
  X,
  RefreshCw,
  CheckCircle2,
  Layers,
  SlidersHorizontal,
  Scissors,
  Users,
  Minus,
  Plus,
  PencilLine,
  ShieldCheck,
  ShoppingBag,
  Zap,
  Info,
} from 'lucide-react';
import type { CartPrintItem } from '../types';
import { formatRupiah } from '../data/mockData';
import { ServiceHeader } from '../components/ServiceHeader';

interface FotokopiPageProps {
  onBack: () => void;
  onAddPrintItem: (item: Omit<CartPrintItem, 'id' | 'selected'>) => void;
  onShowHelp: (title: string, body: string) => void;
}

export const FotokopiPage: React.FC<FotokopiPageProps> = ({
  onBack,
  onAddPrintItem,
  onShowHelp,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sourceMethod, setSourceMethod] = useState<'digital' | 'physical'>('digital');
  const [fileName, setFileName] = useState('Modul_Praktikum_Fisika_2024.pdf');
  const [fileSize, setFileSize] = useState('3.8 MB');
  const [origPages, setOrigPages] = useState(45);
  const [paper, setPaper] = useState<'hvs70' | 'hvs80' | 'f4-75'>('hvs70');
  const [duplex, setDuplex] = useState<'duplex' | 'single'>('duplex');
  const [nup, setNup] = useState<'1' | '2'>('1');
  const [finishing, setFinishing] = useState<'none' | 'corner' | 'book'>('none');
  const [sets, setSets] = useState(10);
  const [note, setNote] = useState('');

  const paperRates = { hvs70: 250, hvs80: 300, 'f4-75': 350 };
  const finishAdd = { none: 0, corner: 500, book: 1000 };

  const effectiveSheetsPerSet =
    duplex === 'duplex'
      ? Math.ceil(origPages / (nup === '2' ? 4 : 2))
      : Math.ceil(origPages / (nup === '2' ? 2 : 1));
  const totalSheets = effectiveSheetsPerSet * sets;
  const totalCost = totalSheets * paperRates[paper] + finishAdd[finishing] * sets;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFileName(f.name);
    setFileSize(`${Math.max(0.2, f.size / (1024 * 1024)).toFixed(1)} MB`);
    setOrigPages(Math.max(5, Math.min(180, Math.round(f.size / 90000) || 45)));
  };

  const handleSubmit = () => {
    const paperName =
      paper === 'hvs70' ? 'HVS 70gsm' : paper === 'hvs80' ? 'HVS 80gsm' : 'F4 75gsm';
    const finishName =
      finishing === 'none'
        ? 'Lepasan'
        : finishing === 'corner'
        ? 'Staples Sudut'
        : 'Staples Buku';
    onAddPrintItem({
      serviceType: 'fotokopi',
      fileName: sourceMethod === 'digital' ? fileName : 'Berkas Fisik Fotokopi',
      specs: [`${sets} Rangkap`, `${paperName} (${duplex === 'duplex' ? 'Duplex' : '1 Sisi'})`, finishName],
      pagesSummary: `${totalSheets} Lembar Total`,
      price: totalCost,
    });
  };

  return (
    <div className="pb-24">
      <ServiceHeader
        title="Layanan Fotokopi"
        subtitle="Penggandaan Diktat, Modul & Berkas Kampus"
        badgeText="KILAT"
        badgeVariant="orange"
        onBack={onBack}
        onHelp={() =>
          onShowHelp(
            'Layanan Fotokopi Kilat',
            'Pilih mode Bolak-balik (Duplex) untuk menghemat pemakaian kertas hingga 50%. Cocok untuk diktat praktikum atau modul satu kelas.'
          )
        }
      />

      <div className="px-4 pt-4 space-y-4">
        {/* 1. Metode Sumber Berkas */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[13.5px] font-extrabold text-slate-900">1. Metode Sumber Berkas</h2>
            <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[10.5px] font-bold">
              Pilih 1 Opsi
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setSourceMethod('digital')}
              className={`rounded-2xl border p-3.5 text-center transition cursor-pointer ${
                sourceMethod === 'digital'
                  ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="w-9 h-9 mx-auto rounded-xl bg-[#1D61E7] text-white flex items-center justify-center mb-2">
                <Upload className="w-4 h-4" />
              </div>
              <div className="text-[12.5px] font-bold text-[#1D61E7]">Unggah File Digital</div>
              <div className="text-[10.5px] text-slate-500 mt-0.5">PDF/Docx Siap Gandakan</div>
            </button>

            <button
              type="button"
              onClick={() => setSourceMethod('physical')}
              className={`rounded-2xl border p-3.5 text-center transition cursor-pointer ${
                sourceMethod === 'physical'
                  ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="w-9 h-9 mx-auto rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center mb-2">
                <Truck className="w-4 h-4" />
              </div>
              <div className="text-[12.5px] font-bold text-slate-800">Antar Berkas Fisik</div>
              <div className="text-[10.5px] text-slate-500 mt-0.5">Drop Point / Kurir Ambil</div>
            </button>
          </div>
        </section>

        {/* 2. Informasi & Pratinjau Berkas */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[13.5px] font-extrabold text-slate-900 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[#1D61E7]" />
              2. Informasi & Pratinjau Berkas
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[10px] font-bold tabular-nums">
              {origPages} Halaman Terdeteksi
            </span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#FFF2E8] text-[#EA580C] flex items-center justify-center shrink-0">
                  <span className="text-[9px] font-extrabold border border-orange-300 px-1 rounded">
                    PDF
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-slate-900 truncate">{fileName}</div>
                  <div className="text-[11px] text-slate-500 tabular-nums">
                    {fileSize} • {origPages} lembar asli
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Hapus atau ganti berkas"
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full w-full bg-[#1D61E7] rounded-full" />
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[11.5px]">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="font-bold text-[#1D61E7] flex items-center gap-1 hover:underline cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Ganti Dokumen
              </button>
              <span className="font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Siap dicetak
              </span>
            </div>
          </div>
        </section>

        {/* 3. Pilihan Kertas Fotokopi */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[13.5px] font-extrabold text-slate-900 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#1D61E7]" />
              3. Pilihan Kertas Fotokopi
            </h2>
            <span className="text-[11px] text-slate-500">Ukuran & Gramatur</span>
          </div>

          <div className="space-y-2.5">
            {(
              [
                {
                  id: 'hvs70',
                  title: 'HVS 70gsm Ekonomis',
                  badge: 'Terpopuler',
                  desc: 'Cocok untuk catatan ringkas kuliah & bahan bacaan rutin',
                  price: 'Rp250',
                },
                {
                  id: 'hvs80',
                  title: 'HVS 80gsm Standar',
                  desc: 'Lebih tebal, tidak tembus tinta, ideal untuk laporan akhir',
                  price: 'Rp300',
                },
                {
                  id: 'f4-75',
                  title: 'Kertas F4 / Folio 75gsm',
                  desc: 'Ukuran panjang standar arsip surat & administrasi prodi',
                  price: 'Rp350',
                },
              ] as const
            ).map((opt) => {
              const active = paper === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPaper(opt.id)}
                  className={`w-full rounded-2xl border p-3.5 flex items-center justify-between gap-2 text-left transition cursor-pointer ${
                    active
                      ? 'border-[#F96302] bg-[#FFFDFB] ring-1 ring-[#F96302]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        active ? 'border-[#F96302] bg-[#F96302]' : 'border-slate-300'
                      }`}
                    >
                      {active && <span className="w-2 h-2 rounded-full bg-white" />}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[13px] font-extrabold text-slate-900">
                          {opt.title}
                        </span>
                        {'badge' in opt && opt.badge && (
                          <span className="px-2 py-0.5 rounded-md bg-[#FFEFE5] text-[#EA580C] text-[9.5px] font-bold">
                            {opt.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{opt.desc}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div
                      className={`text-[13.5px] font-extrabold tabular-nums ${
                        active ? 'text-[#F96302]' : 'text-slate-900'
                      }`}
                    >
                      {opt.price}
                    </div>
                    <div className="text-[10px] text-slate-400">/lembar</div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Jenis & Format Cetak */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-3.5">
          <h2 className="text-[13.5px] font-extrabold text-slate-900 flex items-center gap-1.5">
            <SlidersHorizontal className="w-4 h-4 text-[#1D61E7]" />
            4. Jenis & Format Cetak
          </h2>

          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/70 p-2.5 flex items-center justify-between gap-2">
            <div>
              <div className="text-[12.5px] font-bold text-slate-900">Hitam Putih Standar</div>
              <div className="text-[10.5px] text-slate-500">Teks pekat & tajam, hemat toner</div>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[10.5px] font-semibold text-slate-600">
              Tersedia
            </span>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] font-bold text-slate-800">
                Cetak Bolak-Balik (Duplex)
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                Hemat 50% Kertas
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDuplex('duplex')}
                className={`rounded-xl border p-2.5 flex items-center gap-2 text-left cursor-pointer ${
                  duplex === 'duplex'
                    ? 'border-[#F96302] bg-[#FFF8F3] ring-1 ring-[#F96302]'
                    : 'border-slate-200'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    duplex === 'duplex' ? 'border-[#F96302] bg-[#F96302]' : 'border-slate-300'
                  }`}
                >
                  {duplex === 'duplex' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                <span className="text-[11.5px] font-bold text-slate-900">Bolak-balik (Hemat)</span>
              </button>

              <button
                type="button"
                onClick={() => setDuplex('single')}
                className={`rounded-xl border p-2.5 flex items-center gap-2 text-left cursor-pointer ${
                  duplex === 'single'
                    ? 'border-[#F96302] bg-[#FFF8F3] ring-1 ring-[#F96302]'
                    : 'border-slate-200'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    duplex === 'single' ? 'border-[#F96302] bg-[#F96302]' : 'border-slate-300'
                  }`}
                >
                  {duplex === 'single' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                <span className="text-[11.5px] font-bold text-slate-800">1 Sisi (Single)</span>
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] font-bold text-slate-800">
                Halaman per Lembar (N-Up)
              </span>
              <span className="text-[10.5px] text-slate-400">Ukuran layout</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setNup('1')}
                className={`rounded-xl border p-2.5 flex items-center gap-2 text-left cursor-pointer ${
                  nup === '1'
                    ? 'border-[#F96302] bg-[#FFF8F3] ring-1 ring-[#F96302]'
                    : 'border-slate-200'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    nup === '1' ? 'border-[#F96302] bg-[#F96302]' : 'border-slate-300'
                  }`}
                >
                  {nup === '1' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                <span className="text-[11.5px] font-bold text-slate-900">1 Halaman / Lembar</span>
              </button>

              <button
                type="button"
                onClick={() => setNup('2')}
                className={`rounded-xl border p-2.5 flex items-center gap-2 text-left cursor-pointer ${
                  nup === '2'
                    ? 'border-[#F96302] bg-[#FFF8F3] ring-1 ring-[#F96302]'
                    : 'border-slate-200'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    nup === '2' ? 'border-[#F96302] bg-[#F96302]' : 'border-slate-300'
                  }`}
                >
                  {nup === '2' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                <span className="text-[11.5px] font-bold text-slate-800">2 Halaman (2-in-1)</span>
              </button>
            </div>
          </div>
        </section>

        {/* 5. Finishing Cepat */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[13.5px] font-extrabold text-slate-900 flex items-center gap-1.5">
              <Scissors className="w-4 h-4 text-[#1D61E7]" />
              5. Finishing Cepat
            </h2>
            <span className="text-[11px] text-slate-500">Opsional</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'none', title: 'Lepasan', sub: 'Tanpa Jilid', price: 'Gratis' },
                { id: 'corner', title: 'Staples Sudut', sub: 'Pojok Kiri Atas', price: '+Rp500' },
                { id: 'book', title: 'Staples Buku', sub: 'Lipat Tengah', price: '+Rp1.000' },
              ] as const
            ).map((opt) => {
              const active = finishing === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFinishing(opt.id)}
                  className={`rounded-2xl border p-2.5 text-center transition cursor-pointer ${
                    active
                      ? 'border-[#F96302] bg-[#FFFDFB] ring-1 ring-[#F96302]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="text-[12px] font-extrabold text-slate-900 mt-1">{opt.title}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{opt.sub}</div>
                  <div
                    className={`text-[11px] font-bold mt-2 tabular-nums ${
                      opt.id === 'none' ? 'text-slate-700' : 'text-[#F96302]'
                    }`}
                  >
                    {opt.price}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 6. Jumlah Rangkap / Set */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-[13.5px] font-extrabold text-slate-900 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#1D61E7]" />
              6. Jumlah Rangkap / Set
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Misal: untuk dibagikan sekelompok
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSets((s) => Math.max(1, s - 1))}
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-7 text-center text-[15px] font-extrabold tabular-nums">{sets}</span>
            <button
              type="button"
              onClick={() => setSets((s) => s + 1)}
              className="w-9 h-9 rounded-full bg-[#F96302] text-white flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 7. Catatan */}
        <section>
          <h2 className="text-[13.5px] font-extrabold text-slate-900 flex items-center gap-1.5 mb-2">
            <PencilLine className="w-4 h-4 text-[#1D61E7]" />
            7. Catatan Khusus Operator
          </h2>
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Contoh: Halaman 1-5 jangan di-staples terpisah, pisahkan per 1 set dalam plastik transparan ya kak."
            className="w-full rounded-2xl border border-slate-200 bg-white p-3.5 text-[12px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#F96302] resize-none"
          />
        </section>

        {/* Guarantee */}
        <div className="rounded-2xl bg-[#EFF6FF] border border-blue-100 p-3.5 flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-[#1D61E7] shrink-0 mt-0.5" />
          <p className="text-[11.5px] text-slate-700 leading-relaxed">
            <strong className="text-slate-900">Jaminan Kelar.in Tepat Waktu:</strong> Kualitas cetak
            bergaransi. Hasil pudar atau cacat potong akan diganti baru 100% tanpa ribet.
          </p>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 mt-6 flex items-center justify-between gap-3 shadow-[0_-6px_20px_rgba(15,23,42,0.06)]">
        <div>
          <div className="text-[11px] text-slate-500 flex items-center gap-1 tabular-nums">
            Total Biaya ({totalSheets} lembar)
            <Info className="w-3 h-3 text-slate-400" />
          </div>
          <div className="text-[20px] font-extrabold text-[#F96302] tabular-nums leading-tight">
            {formatRupiah(totalCost)}
          </div>
          <div className="text-[10.5px] font-bold text-emerald-600 flex items-center gap-1">
            <Zap className="w-3 h-3 fill-current" />
            Siap ambil dalam ~35 menit
          </div>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="px-5 py-3 rounded-2xl bg-[#F96302] hover:bg-[#E55800] text-white text-[13px] font-extrabold flex items-center gap-2 shadow-md shadow-orange-500/20 active:scale-95 transition cursor-pointer shrink-0"
        >
          <ShoppingBag className="w-4 h-4" />
          Masuk Keranjang
        </button>
      </div>
    </div>
  );
};
