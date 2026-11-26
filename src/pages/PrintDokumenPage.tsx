import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  RefreshCw,
  FileCheck2,
  Minus,
  Plus,
  Info,
  ShoppingBag,
} from 'lucide-react';
import type { CartPrintItem } from '../types';
import { formatRupiah } from '../data/mockData';
import { ServiceHeader } from '../components/ServiceHeader';

interface PrintDokumenPageProps {
  onBack: () => void;
  onAddPrintItem: (item: Omit<CartPrintItem, 'id' | 'selected'>) => void;
  onShowHelp: (title: string, body: string) => void;
}

export const PrintDokumenPage: React.FC<PrintDokumenPageProps> = ({
  onBack,
  onAddPrintItem,
  onShowHelp,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('Tugas_Akhir_Bab1-3.pdf');
  const [pages, setPages] = useState(24);
  const [fileSize, setFileSize] = useState('3.2 MB');
  const [inkMode, setInkMode] = useState<'bw' | 'partial' | 'full'>('bw');
  const [paperType, setPaperType] = useState<'a4-75' | 'a4-80' | 'f4-75' | 'bookpaper'>('a4-75');
  const [sided, setSided] = useState<'simplex' | 'duplex'>('simplex');
  const [rangeMode, setRangeMode] = useState<'all' | 'custom'>('all');
  const [customRange, setCustomRange] = useState('');
  const [copies, setCopies] = useState(2);
  const [note, setNote] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);

  const inkRates = { bw: 350, partial: 1000, full: 2000 };
  const paperAdd = { 'a4-75': 0, 'a4-80': 50, 'f4-75': 100, bookpaper: 150 };
  const unitPrice = inkRates[inkMode] + paperAdd[paperType];
  const totalSheets = pages * copies;
  const totalPrice = totalSheets * unitPrice;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFileName(f.name);
    setFileSize(`${Math.max(0.2, f.size / (1024 * 1024)).toFixed(1)} MB`);
    setPages(Math.max(4, Math.min(120, Math.round(f.size / 120000) || 24)));
  };

  const handleSubmit = () => {
    const inkLabel =
      inkMode === 'bw' ? 'B&W' : inkMode === 'partial' ? 'Warna Sebagian' : 'Full Color HD';
    const paperLabel =
      paperType === 'a4-75'
        ? 'A4 (75gsm)'
        : paperType === 'a4-80'
        ? 'A4 (80gsm)'
        : paperType === 'f4-75'
        ? 'F4 (75gsm)'
        : 'Bookpaper';
    onAddPrintItem({
      serviceType: 'print',
      fileName,
      specs: [`${copies} Rangkap`, `${paperLabel} ${inkLabel}`, sided === 'duplex' ? 'Bolak-Balik' : '1 Sisi'],
      pagesSummary: `${pages} Halaman x ${copies}`,
      price: totalPrice,
    });
  };

  return (
    <div className="pb-24">
      <ServiceHeader
        title="Print Dokumen"
        subtitle="Gerai Kampus Siaga"
        badgeVariant="greenDot"
        onBack={onBack}
        onHelp={() =>
          onShowHelp(
            'Panduan Print Dokumen',
            'Unggah file PDF agar tata letak halaman tidak bergeser. Pilih mode Hitam Putih (Rp350/lbr) untuk draft skripsi atau Full Color HD untuk portofolio.'
          )
        }
      />

      <div className="px-4 pt-4 space-y-4">
        {/* Section 1: File Dokumen */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[12px] font-extrabold flex items-center justify-center">
                1
              </span>
              <h2 className="text-[14px] font-extrabold text-slate-900">File Dokumen</h2>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[10.5px] font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              Terverifikasi
            </span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <span className="text-[9px] font-extrabold border border-red-300 px-1 rounded">
                    PDF
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-slate-900 truncate">{fileName}</div>
                  <div className="text-[11px] text-slate-500 tabular-nums">
                    {pages} Halaman • {fileSize}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-blue-200 text-[#1D61E7] text-[11px] font-bold flex items-center gap-1 cursor-pointer shrink-0"
              >
                <RefreshCw className="w-3 h-3" />
                Ganti
              </button>
            </div>

            <div className="mt-2.5 pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-[11px]">
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <FileCheck2 className="w-3.5 h-3.5" />
                Format A4 Siap Cetak
              </span>
              <button
                type="button"
                onClick={() => setPreviewOpen((v) => !v)}
                className="font-bold text-[#1D61E7] hover:underline cursor-pointer"
              >
                {previewOpen ? 'Tutup Pratinjau' : 'Pratinjau PDF'}
              </button>
            </div>

            {previewOpen && (
              <div className="mt-2.5 p-3 rounded-lg bg-white border border-slate-200 text-[11px] text-slate-600">
                Pratinjau ringkas: <strong>{fileName}</strong> • {pages} halaman ukuran A4 portrait,
                margin aman untuk penjilidan.
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Mode Tinta & Warna */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[12px] font-extrabold flex items-center justify-center">
                2
              </span>
              <h2 className="text-[14px] font-extrabold text-slate-900">Mode Tinta & Warna</h2>
            </div>
            <span className="text-[11px] text-slate-400">Pilih salah satu</span>
          </div>

          <div className="space-y-2.5">
            {(
              [
                {
                  id: 'bw',
                  title: 'Hitam Putih (B&W)',
                  tag: 'Paling Hemat',
                  tagClass: 'bg-slate-100 text-slate-700',
                  desc: 'Cocok untuk skripsi, teks laporan, dan modul latihan',
                  price: 'Rp350',
                },
                {
                  id: 'partial',
                  title: 'Warna Sebagian',
                  tag: 'Populer',
                  tagClass: 'bg-amber-100 text-amber-800',
                  desc: 'Teks dengan grafik mini, logo kop, bagan diagram',
                  price: 'Rp1.000',
                },
                {
                  id: 'full',
                  title: 'Full Color HD',
                  desc: 'Foto resolusi tinggi, cover laporan & poster grafis',
                  price: 'Rp2.000',
                },
              ] as const
            ).map((opt) => {
              const active = inkMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setInkMode(opt.id)}
                  className={`w-full rounded-xl border p-3 flex items-center justify-between gap-2 text-left transition cursor-pointer ${
                    active
                      ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        active ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                      }`}
                    >
                      {active && <span className="w-2 h-2 rounded-full bg-white" />}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[13px] font-extrabold text-slate-900">
                          {opt.title}
                        </span>
                        {'tag' in opt && opt.tag && (
                          <span
                            className={`px-2 py-0.5 rounded-md text-[9.5px] font-bold ${opt.tagClass}`}
                          >
                            {opt.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{opt.desc}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div
                      className={`text-[13px] font-extrabold tabular-nums ${
                        active ? 'text-[#F96302]' : 'text-slate-800'
                      }`}
                    >
                      {opt.price}
                    </div>
                    <div className="text-[10px] text-slate-400">/lbr</div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 3: Jenis & Ukuran Kertas */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[12px] font-extrabold flex items-center justify-center">
                3
              </span>
              <h2 className="text-[14px] font-extrabold text-slate-900">Jenis & Ukuran Kertas</h2>
            </div>
            <span className="px-2 py-0.5 rounded-lg bg-[#EFF6FF] text-[#1D61E7] text-[10px] font-bold">
              Kertas Standar Ujian
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {(
              [
                {
                  id: 'a4-75',
                  title: 'A4 (75 gsm)',
                  desc: 'Standar Tugas Kuliah',
                  badge: 'Default',
                },
                {
                  id: 'a4-80',
                  title: 'A4 (80 gsm)',
                  desc: 'Tebal Premium / Skripsi',
                  extra: '+Rp50',
                },
                {
                  id: 'f4-75',
                  title: 'F4 / Folio (75 gsm)',
                  desc: 'Legalitas & Arsip Kampus',
                  extra: '+Rp100',
                },
                {
                  id: 'bookpaper',
                  title: 'Bookpaper (70 gsm)',
                  desc: 'Kertas Novel / Creamy',
                  extra: '+Rp150',
                },
              ] as const
            ).map((opt) => {
              const active = paperType === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPaperType(opt.id)}
                  className={`rounded-xl border p-3 text-left transition cursor-pointer ${
                    active
                      ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        active ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                      }`}
                    >
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    {'badge' in opt && opt.badge ? (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[9.5px] font-bold">
                        {opt.badge}
                      </span>
                    ) : (
                      <span className="text-[10.5px] font-bold text-[#F96302] tabular-nums">
                        {'extra' in opt ? opt.extra : ''}
                      </span>
                    )}
                  </div>
                  <div className="text-[12.5px] font-extrabold text-slate-900">{opt.title}</div>
                  <div className="text-[10.5px] text-slate-500 mt-0.5 leading-snug">{opt.desc}</div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 4: Pengaturan Sisi & Halaman */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[12px] font-extrabold flex items-center justify-center">
              4
            </span>
            <h2 className="text-[14px] font-extrabold text-slate-900">
              Pengaturan Sisi & Halaman
            </h2>
          </div>

          <div>
            <div className="text-[11.5px] font-semibold text-slate-600 mb-2">
              Pilihan Muka Halaman
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setSided('simplex')}
                className={`rounded-xl border p-2.5 flex items-center gap-2 text-left cursor-pointer ${
                  sided === 'simplex'
                    ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                    : 'border-slate-200'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    sided === 'simplex' ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                  }`}
                >
                  {sided === 'simplex' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                <div>
                  <div className="text-[12px] font-bold text-slate-900">1 Sisi (Simplex)</div>
                  <div className="text-[10px] text-slate-500">Cetak halaman depan saja</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSided('duplex')}
                className={`rounded-xl border p-2.5 flex items-center gap-2 text-left cursor-pointer ${
                  sided === 'duplex'
                    ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                    : 'border-slate-200'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    sided === 'duplex' ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                  }`}
                >
                  {sided === 'duplex' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                <div>
                  <div className="text-[12px] font-bold text-slate-900">Bolak-Balik</div>
                  <div className="text-[10px] text-slate-500">Hemat kertas & rapi</div>
                </div>
              </button>
            </div>
          </div>

          <div>
            <div className="text-[11.5px] font-semibold text-slate-600 mb-2">Jangkauan Halaman</div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setRangeMode('all')}
                className={`rounded-xl border p-2.5 flex items-center gap-2 text-left cursor-pointer ${
                  rangeMode === 'all'
                    ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                    : 'border-slate-200'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    rangeMode === 'all' ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                  }`}
                >
                  {rangeMode === 'all' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                <span className="text-[12px] font-bold text-slate-900">
                  Semua Halaman ({pages})
                </span>
              </button>

              <button
                type="button"
                onClick={() => setRangeMode('custom')}
                className={`rounded-xl border p-2.5 flex items-center gap-2 text-left cursor-pointer ${
                  rangeMode === 'custom'
                    ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                    : 'border-slate-200'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    rangeMode === 'custom' ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                  }`}
                >
                  {rangeMode === 'custom' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                <span className="text-[12px] font-bold text-slate-900">Halaman Tertentu</span>
              </button>
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2">
              <input
                type="text"
                value={customRange}
                onChange={(e) => {
                  setCustomRange(e.target.value);
                  setRangeMode('custom');
                }}
                placeholder="Contoh: 1-10, 15, 20-24"
                className="w-full text-[12px] text-slate-800 placeholder:text-slate-400 bg-transparent focus:outline-none"
              />
              <span className="text-[11px] font-semibold text-slate-500 whitespace-nowrap tabular-nums">
                Total: {pages} Hal
              </span>
            </div>
          </div>
        </section>

        {/* Section 5: Jumlah Salinan */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[12px] font-extrabold flex items-center justify-center shrink-0">
              5
            </span>
            <div>
              <h2 className="text-[14px] font-extrabold text-slate-900">Jumlah Salinan</h2>
              <p className="text-[11px] text-slate-500">Eksemplar / bundle dokumen</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCopies((c) => Math.max(1, c - 1))}
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-6 text-center text-[15px] font-extrabold tabular-nums">{copies}</span>
            <button
              type="button"
              onClick={() => setCopies((c) => c + 1)}
              className="w-9 h-9 rounded-full bg-[#1D61E7] text-white flex items-center justify-center hover:bg-[#174EC2] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Section 6: Instruksi Khusus */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-6 h-6 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[12px] font-extrabold flex items-center justify-center">
              6
            </span>
            <h2 className="text-[14px] font-extrabold text-slate-900">Instruksi Khusus Operator</h2>
          </div>
          <p className="text-[11px] text-slate-500 mb-2">
            Keterangan staples, penjilidan mika, atau urutan cetak
          </p>
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Tolong print bolak-balik ya kak, halaman judul jangan kena staples"
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-[12px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1D61E7] resize-none"
          />
        </section>

        {/* Info Formula */}
        <div className="rounded-2xl bg-[#EFF6FF] border border-blue-100 p-3 flex items-center justify-between gap-3">
          <div className="flex items-start gap-2 text-[11px] text-slate-700">
            <Info className="w-4 h-4 text-[#F96302] shrink-0 mt-0.5" />
            <span className="tabular-nums">
              Perhitungan: {pages} hal × {copies} copy × {formatRupiah(unitPrice)}
            </span>
          </div>
          <span className="text-[11.5px] font-extrabold text-slate-900 whitespace-nowrap">
            Estimasi Beres: ~15 mnt
          </span>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 mt-6 flex items-center justify-between gap-3 shadow-[0_-6px_20px_rgba(15,23,42,0.06)]">
        <div>
          <div className="text-[11px] text-slate-500">Total Estimasi Cetak</div>
          <div className="flex items-baseline gap-1">
            <span className="text-[20px] font-extrabold text-[#F96302] tabular-nums">
              {formatRupiah(totalPrice)}
            </span>
            <span className="text-[11px] text-slate-500 tabular-nums">({totalSheets} lbr)</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="px-5 py-3 rounded-2xl bg-[#F96302] hover:bg-[#E55800] text-white text-[13px] font-extrabold flex items-center gap-2 shadow-md shadow-orange-500/20 active:scale-95 transition cursor-pointer shrink-0"
        >
          <ShoppingBag className="w-4 h-4" />
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
};
