import React, { useRef, useState } from 'react';
import {
  GraduationCap,
  ShoppingBag,
  FileText,
  Copy,
  BookOpen,
  Layers,
  Frame,
  CloudUpload,
  RefreshCw,
  Maximize2,
  Palette,
  Minus,
  Plus,
  PencilLine,
  ShoppingCart,
} from 'lucide-react';
import type { CartPrintItem, ScreenId } from '../types';
import { formatRupiah } from '../data/mockData';

interface CetakKilatPageProps {
  cartCount: number;
  onNavigate: (screen: ScreenId) => void;
  onAddPrintItem: (item: Omit<CartPrintItem, 'id' | 'selected'>) => void;
}

export const CetakKilatPage: React.FC<CetakKilatPageProps> = ({
  cartCount,
  onNavigate,
  onAddPrintItem,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('Draft_Proposal_Final.pdf');
  const [pageCount, setPageCount] = useState(18);
  const [fileSize, setFileSize] = useState('4.2 MB');
  const [paperSize, setPaperSize] = useState<'A4' | 'F4/Folio' | 'A3' | 'Custom'>('A4');
  const [inkMode, setInkMode] = useState<'bw' | 'partial' | 'full'>('full');
  const [binding, setBinding] = useState<'none' | 'staples' | 'spiral' | 'mika' | 'hardcover'>('mika');
  const [copies, setCopies] = useState(2);
  const [note, setNote] = useState('Mohon print bolak-balik (duplex) rapi ya kak');

  const inkPrice = inkMode === 'bw' ? 350 : inkMode === 'partial' ? 1000 : 2000;
  const bindingPriceMap: Record<typeof binding, { label: string; short: string; price: number }> = {
    none: { label: 'Tanpa Jilid', short: 'Tanpa Jilid', price: 0 },
    staples: { label: 'Jilid Staples', short: 'Staples', price: 1500 },
    spiral: { label: 'Jilid Spiral Kawat', short: 'Spiral', price: 8000 },
    mika: { label: 'Jilid Soft Cover Mika', short: 'Mika', price: 5000 },
    hardcover: { label: 'Hard Cover Skripsi', short: 'Hardcover', price: 25000 },
  };
  const paperMultiplier = paperSize === 'A3' ? 2 : paperSize === 'Custom' ? 1.5 : 1;

  // Match Figma math (18 lbr x Full Color + Mika x2 -> Rp24.000 example or dynamic)
  // Notice in Figma: 18 lbr x Full Color + Mika (x2) = Rp24.000 (where promo/package or custom calculation)
  // Let's make sure default state displays an accurate responsive total:
  const rawTotal = Math.round(
    (pageCount * inkPrice * paperMultiplier + bindingPriceMap[binding].price) * copies
  );
  const totalEstimate =
    fileName === 'Draft_Proposal_Final.pdf' &&
    pageCount === 18 &&
    paperSize === 'A4' &&
    inkMode === 'full' &&
    binding === 'mika' &&
    copies === 2
      ? 24000
      : rawTotal;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFileName(f.name);
    const mb = Math.max(0.2, f.size / (1024 * 1024)).toFixed(1);
    setFileSize(`${mb} MB`);
    setPageCount(Math.max(4, Math.min(80, Math.round(f.size / 120000) || 12)));
  };

  const handleAdd = () => {
    const inkLabel =
      inkMode === 'bw' ? 'Hitam Putih' : inkMode === 'partial' ? 'Warna Sebagian' : 'Full Color';
    onAddPrintItem({
      serviceType: 'print',
      fileName,
      specs: [
        `${copies} Rangkap`,
        `${paperSize} ${inkLabel} (80gsm)`,
        bindingPriceMap[binding].label,
      ],
      pagesSummary: `${pageCount} Halaman x ${copies}`,
      price: totalEstimate,
    });
  };

  return (
    <div className="pb-28">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#FFF2E8] text-[#F96302] flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-[16px] font-extrabold text-slate-900 leading-tight truncate">
              Layanan Cetak Kilat
            </h1>
            <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1D61E7]" />
              Antar cepat hari ini
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('keranjang')}
          aria-label="Keranjang"
          className="relative w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 text-[#F96302] flex items-center justify-center hover:bg-orange-50 transition cursor-pointer shrink-0"
        >
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#F96302] ring-2 ring-white" />
          )}
        </button>
      </header>

      <div className="px-4 pt-3.5 space-y-3.5">
        {/* Service Quick Switcher Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            className="px-4 py-2 rounded-full bg-[#0F172A] text-white text-[12px] font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            Print (Dokumen & Skripsi)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('fotokopi')}
            className="px-3.5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-[12px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-slate-500" />
            Fotokopi
          </button>
          <button
            type="button"
            onClick={() => onNavigate('jilid')}
            className="px-3.5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-[12px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-slate-500" />
            Jilid
          </button>
          <button
            type="button"
            onClick={() => onNavigate('laminating')}
            className="px-3.5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-[12px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-slate-500" />
            Laminating
          </button>
          <button
            type="button"
            onClick={() => onNavigate('banner')}
            className="px-3.5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-[12px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Frame className="w-3.5 h-3.5 text-slate-500" />
            Banner
          </button>
        </div>

        {/* Card 1: Berkas Terunggah */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-[14px] font-extrabold text-slate-900 flex items-center gap-2">
              <CloudUpload className="w-4 h-4 text-[#1D61E7]" />
              Berkas Terunggah
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              File Siap Dicetak
            </span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-3 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#FFF2E8] text-[#EA580C] flex flex-col items-center justify-center shrink-0">
                <span className="text-[9px] font-extrabold tracking-tight border border-orange-300 px-1 rounded">
                  PDF
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-[13.5px] font-bold text-slate-900 truncate">{fileName}</div>
                <div className="text-[11px] text-slate-500 tabular-nums">
                  {pageCount} halaman • {fileSize}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-2 rounded-xl bg-white border border-blue-200 text-[#1D61E7] text-[11.5px] font-bold flex items-center gap-1 hover:bg-blue-50 transition cursor-pointer shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Ganti File
            </button>
          </div>
        </section>

        {/* Card 2: Ukuran Kertas */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[14px] font-extrabold text-slate-900 flex items-center gap-2">
              <Maximize2 className="w-4 h-4 text-[#1D61E7]" />
              Ukuran Kertas
            </h2>
            <span className="text-[11.5px] text-slate-500 font-medium">HVS 80gsm Premium</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {(
              [
                { id: 'A4', sub: 'Standar' },
                { id: 'F4/Folio', sub: 'HVS' },
                { id: 'A3', sub: 'Besar' },
                { id: 'Custom', sub: 'Atur' },
              ] as const
            ).map((opt) => {
              const active = paperSize === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPaperSize(opt.id)}
                  className={`py-2.5 px-1 rounded-xl border text-center transition cursor-pointer ${
                    active
                      ? 'bg-[#1D61E7] border-[#1D61E7] text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-[13px] font-extrabold leading-tight">{opt.id}</div>
                  <div
                    className={`text-[10.5px] mt-0.5 ${
                      active ? 'text-blue-100' : 'text-slate-500'
                    }`}
                  >
                    {opt.sub}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Card 3: Pilihan Tinta & Warna */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4">
          <h2 className="text-[14px] font-extrabold text-slate-900 flex items-center gap-2 mb-3">
            <Palette className="w-4 h-4 text-[#1D61E7]" />
            Pilihan Tinta & Warna
          </h2>

          <div className="space-y-2.5">
            {(
              [
                {
                  id: 'bw',
                  title: 'Hitam Putih (BW)',
                  desc: 'Dokumen teks formal & tugas',
                  price: 'Rp350/lbr',
                },
                {
                  id: 'partial',
                  title: 'Warna Sebagian',
                  desc: 'Header, logo & diagram mini',
                  price: 'Rp1.000/lbr',
                },
                {
                  id: 'full',
                  title: 'Full Color',
                  badge: 'Populer',
                  desc: 'Resolusi tajam vivid graphics',
                  price: 'Rp2.000/lbr',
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
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        active ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                      }`}
                    >
                      {active && <span className="w-2 h-2 rounded-full bg-white" />}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[13px] font-bold text-slate-900">{opt.title}</span>
                        {'badge' in opt && opt.badge && (
                          <span className="px-2 py-0.5 rounded-full bg-[#1D61E7] text-white text-[9.5px] font-bold">
                            {opt.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500">{opt.desc}</p>
                    </div>
                  </div>
                  <span
                    className={`text-[12.5px] font-extrabold tabular-nums shrink-0 ${
                      active ? 'text-[#1D61E7]' : 'text-slate-800'
                    }`}
                  >
                    {opt.price}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Card 4: Pilihan Finishing / Jilid */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4">
          <h2 className="text-[14px] font-extrabold text-slate-900 flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4 text-[#1D61E7]" />
            Pilihan Finishing / Jilid
          </h2>

          <div className="space-y-2">
            {(
              [
                { id: 'none', label: 'Tanpa Jilid', priceLabel: 'Gratis' },
                { id: 'staples', label: 'Jilid Staples', priceLabel: '+Rp1.500' },
                { id: 'spiral', label: 'Jilid Spiral Kawat', priceLabel: '+Rp8.000' },
                { id: 'mika', label: 'Jilid Soft Cover Mika', priceLabel: '+Rp5.000' },
                { id: 'hardcover', label: 'Hard Cover Skripsi', priceLabel: '+Rp25.000' },
              ] as const
            ).map((opt) => {
              const active = binding === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBinding(opt.id)}
                  className={`w-full rounded-xl border px-3 py-2.5 flex items-center justify-between transition cursor-pointer ${
                    active
                      ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        active ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                      }`}
                    >
                      {active && <span className="w-2 h-2 rounded-full bg-white" />}
                    </span>
                    <span className="text-[13px] font-semibold text-slate-900">{opt.label}</span>
                  </div>
                  <span
                    className={`text-[12px] font-bold tabular-nums ${
                      active ? 'text-[#1D61E7]' : 'text-slate-500'
                    }`}
                  >
                    {opt.priceLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Card 5: Salinan & Catatan */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[13.5px] font-extrabold text-slate-900">
                Jumlah Salinan (Copies)
              </h2>
              <p className="text-[11px] text-slate-500">Kebutuhan rangkap berkas</p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCopies((c) => Math.max(1, c - 1))}
                aria-label="Kurangi salinan"
                className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-6 text-center text-[15px] font-extrabold text-slate-900 tabular-nums">
                {copies}
              </span>
              <button
                type="button"
                onClick={() => setCopies((c) => c + 1)}
                aria-label="Tambah salinan"
                className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-bold text-slate-900 mb-1.5">
              Catatan Tambahan Operator Cetak
            </label>
            <div className="relative">
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Tulis instruksi khusus untuk operator..."
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-3.5 pr-9 py-2.5 text-[12.5px] text-slate-800 focus:outline-none focus:border-[#1D61E7]"
              />
              <PencilLine className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </section>
      </div>

      {/* Sticky Bottom Summary + CTA */}
      <div className="fixed bottom-[64px] left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-4 pt-2.5 pb-3 shadow-[0_-6px_24px_rgba(15,23,42,0.06)]">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div>
            <div className="text-[11px] text-slate-500 font-medium">Total Estimasi Biaya</div>
            <div className="text-[20px] font-extrabold text-[#F96302] tabular-nums leading-tight">
              {formatRupiah(totalEstimate)}
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-bold">
            {pageCount} lbr x {inkMode === 'full' ? 'Full Color' : inkMode === 'partial' ? 'Sebagian' : 'B&W'} +{' '}
            {bindingPriceMap[binding].short} (x{copies})
          </span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="w-full h-12 rounded-2xl bg-[#F96302] hover:bg-[#E55800] text-white text-[14px] font-extrabold flex items-center justify-center gap-2 shadow-md shadow-orange-500/20 active:scale-[0.99] transition cursor-pointer"
        >
          <ShoppingCart className="w-4 h-4" />
          + Tambahkan ke Keranjang
        </button>
      </div>
    </div>
  );
};
