import React, { useRef, useState } from 'react';
import {
  Image as ImageIcon,
  Columns2,
  CloudUpload,
  Info,
  CheckCircle2,
  PlusCircle,
  Layers,
  Ruler,
  ChevronDown,
  Wrench,
  Minus,
  Plus,
  Zap,
  ShoppingBag,
  Droplets,
} from 'lucide-react';
import type { CartPrintItem } from '../types';
import { formatRupiah } from '../data/mockData';
import { ServiceHeader } from '../components/ServiceHeader';

interface BannerPosterPageProps {
  onBack: () => void;
  onAddPrintItem: (item: Omit<CartPrintItem, 'id' | 'selected'>) => void;
  onShowHelp: (title: string, body: string) => void;
}

export const BannerPosterPage: React.FC<BannerPosterPageProps> = ({
  onBack,
  onAddPrintItem,
  onShowHelp,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [categoryTab, setCategoryTab] = useState<'poster' | 'banner'>('poster');
  const [fileName, setFileName] = useState('Poster_Sayembara_Arsi.pdf');
  const [fileSize, setFileSize] = useState('38 MB');
  const [driveLink, setDriveLink] = useState('');
  const [showDriveInput, setShowDriveInput] = useState(false);

  const [material, setMaterial] = useState<'albatros' | 'artpaper' | 'flexi280' | 'korcin440'>(
    'albatros'
  );
  const [dimension, setDimension] = useState<'A3+' | 'A2' | 'A1' | 'A0' | 'xbanner' | 'rollup'>(
    'A1'
  );
  const [customOpen, setCustomOpen] = useState(false);
  const [customWidth, setCustomWidth] = useState(200);
  const [customHeight, setCustomHeight] = useState(100);
  const [stand, setStand] = useState<'none' | 'xbanner' | 'rollup'>('none');
  const [grommet, setGrommet] = useState<'mata-ayam' | 'selongsong'>('mata-ayam');
  const [qty, setQty] = useState(1);

  const dimAreaPrice: Record<typeof dimension, number> = {
    'A3+': 25000,
    A2: 40000,
    A1: 65000,
    A0: 110000,
    xbanner: 60000,
    rollup: 75000,
  };
  const materialFactor: Record<typeof material, number> = {
    albatros: 1,
    artpaper: 0.75,
    flexi280: 0.55,
    korcin440: 1.15,
  };
  const standAdd = stand === 'none' ? 0 : stand === 'xbanner' ? 45000 : 90000;

  const basePrintPrice = customOpen
    ? Math.round(((customWidth * customHeight) / 10000) * 45000 * materialFactor[material])
    : Math.round(dimAreaPrice[dimension] * materialFactor[material]);

  const totalPrice = (basePrintPrice + standAdd) * qty;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFileName(f.name);
    setFileSize(`${Math.max(1, f.size / (1024 * 1024)).toFixed(1)} MB`);
  };

  const handleSubmit = () => {
    const matName =
      material === 'albatros'
        ? 'Albatros Matte'
        : material === 'artpaper'
        ? 'Art Paper 260gsm'
        : material === 'flexi280'
        ? 'Flexi 280gr'
        : 'Flexi Korcin 440gr';
    const dimName = customOpen ? `${customWidth}×${customHeight}cm` : dimension.toUpperCase();
    onAddPrintItem({
      serviceType: 'banner',
      fileName: driveLink.trim() ? `${fileName} (+Drive)` : fileName,
      specs: [`${qty} Lembar`, `${dimName} ${matName}`, stand === 'none' ? 'Tanpa Rangka' : `Plus ${stand}`],
      pagesSummary: `${qty} Pcs • Packing Tabung`,
      price: totalPrice,
    });
  };

  return (
    <div className="pb-24">
      <ServiceHeader
        title="Cetak Banner & Poster"
        subtitle="Materi Presentasi, Seminar, Maket & Event Kampus"
        onBack={onBack}
        onHelp={() =>
          onShowHelp(
            'Cetak Poster & Banner',
            'Untuk sidang tugas akhir atau poster sayembara arsitektur, bahan Albatros Matte dengan tinta Pigment UV paling direkomendasikan karena anti-silau dan tajam.'
          )
        }
      />

      <div className="px-4 pt-3.5 space-y-4">
        {/* Segmented Tabs */}
        <div className="bg-slate-100 p-1 rounded-2xl grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => setCategoryTab('poster')}
            className={`py-2.5 px-3 rounded-xl text-[12px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              categoryTab === 'poster'
                ? 'bg-white text-[#F96302] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="w-4 h-4 shrink-0" />
            <span>Poster Desain / Maket</span>
          </button>
          <button
            type="button"
            onClick={() => setCategoryTab('banner')}
            className={`py-2.5 px-3 rounded-xl text-[12px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              categoryTab === 'banner'
                ? 'bg-white text-[#F96302] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Columns2 className="w-4 h-4 shrink-0" />
            <span>Spanduk / Banner Berdiri</span>
          </button>
        </div>

        {/* Unggah Berkas Desain */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[14px] font-extrabold text-slate-900 flex items-center gap-1.5">
              <CloudUpload className="w-4 h-4 text-[#1D61E7]" />
              Unggah Berkas Desain
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D61E7] text-[10.5px] font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1D61E7]" />
              Siap Proses
            </span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.tif,.tiff,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3.5 space-y-3">
            <div className="rounded-xl bg-[#EFF6FF] border-l-4 border-[#F96302] p-3 flex items-start gap-2">
              <Info className="w-4 h-4 text-[#F96302] shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-700 leading-snug">
                Pastikan resolusi minimal <strong>150–300 DPI</strong> dan mode warna{' '}
                <strong>CMYK</strong> agar cetakan tidak pecah atau meleset warna.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#FFF2E8] text-[#EA580C] flex items-center justify-center shrink-0">
                  <span className="text-[9px] font-extrabold border border-orange-300 px-1 rounded">
                    PDF
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-slate-900 truncate">{fileName}</div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-1">
                    <span className="tabular-nums">{fileSize}</span> •{' '}
                    <span className="text-emerald-700 font-semibold flex items-center gap-0.5">
                      <CheckCircle2 className="w-3 h-3" />
                      Siap Cetak
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-[11.5px] font-bold text-slate-800 hover:bg-slate-50 cursor-pointer shrink-0"
              >
                Ganti
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowDriveInput((v) => !v)}
              className="w-full rounded-xl border border-dashed border-blue-300 bg-[#F8FAFF] p-3 text-center hover:bg-blue-50/70 transition cursor-pointer"
            >
              <div className="text-[12px] font-bold text-[#1D61E7] flex items-center justify-center gap-1.5">
                <PlusCircle className="w-4 h-4" />
                Tambah berkas pendukung / link Google Drive
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">
                Format didukung: PDF, TIFF, JPG, CDR, AI (Maks 250MB)
              </div>
            </button>

            {showDriveInput && (
              <input
                type="url"
                value={driveLink}
                onChange={(e) => setDriveLink(e.target.value)}
                placeholder="Tempel tautan Google Drive di sini..."
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-[12px] text-slate-800 focus:outline-none focus:border-[#1D61E7]"
              />
            )}
          </div>
        </section>

        {/* Pilihan Bahan & Media Cetak */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[14px] font-extrabold text-slate-900 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#F96302]" />
              Pilihan Bahan & Media Cetak
            </h2>
            <span className="text-[11px] font-bold text-[#B45309]">Wajib Dipilih</span>
          </div>

          <div className="space-y-2.5">
            {(
              [
                {
                  id: 'albatros',
                  title: 'Albatros Matte / Luster',
                  badge: 'Rekomendasi Arsi',
                  desc: 'Anti sobek, tahan air, permukaan halus tanpa pantulan cahaya. Sangat mewah untuk pameran & sidang tugas akhir.',
                  tags: ['Tinta Pigment UV', 'Water Resistant'],
                },
                {
                  id: 'artpaper',
                  title: 'Art Paper / Art Carton 260gsm',
                  price: 'Rp 35.000 /m²',
                  desc: 'Permukaan semi-gloss halus & tajam dengan warna kontras pekat. Cocok untuk display poster presentasi grafis.',
                },
                {
                  id: 'flexi280',
                  title: 'Flexi Standard 280gr',
                  price: 'Rp 22.000 /m²',
                  desc: 'Bahan spanduk terpal ekonomis untuk promosi outdoor, baksos kampus, dan spanduk selamat datang event.',
                },
                {
                  id: 'korcin440',
                  title: 'Flexi Korcin 440gr',
                  price: 'Rp 48.000 /m²',
                  desc: 'Ekstra tebal, serat rapat, tahan angin kencang & panas hujan luar ruangan jangka panjang.',
                },
              ] as const
            ).map((opt) => {
              const active = material === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMaterial(opt.id)}
                  className={`w-full rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                    active
                      ? 'border-[#F96302] bg-[#FFFDFB] ring-1 ring-[#F96302]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        active ? 'border-[#F96302] bg-[#F96302]' : 'border-slate-300'
                      }`}
                    >
                      {active && <span className="w-2 h-2 rounded-full bg-white" />}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-extrabold text-slate-900">
                          {opt.title}
                        </span>
                        {'badge' in opt && opt.badge ? (
                          <span className="px-2 py-0.5 rounded-md bg-[#FFEFE5] text-[#C2410C] text-[10px] font-bold shrink-0">
                            {opt.badge}
                          </span>
                        ) : (
                          <span className="text-[12px] font-extrabold text-slate-800 tabular-nums shrink-0">
                            {'price' in opt ? opt.price : ''}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">{opt.desc}</p>
                      {'tags' in opt && opt.tags && (
                        <div className="mt-2 flex items-center gap-3 text-[10.5px] font-semibold text-emerald-700">
                          <span className="flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            {opt.tags[0]}
                          </span>
                          <span className="flex items-center gap-1 text-[#1D61E7]">
                            <Droplets className="w-3 h-3" />
                            {opt.tags[1]}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Dimensi & Ukuran */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[14px] font-extrabold text-slate-900 flex items-center gap-1.5">
              <Ruler className="w-4 h-4 text-[#1D61E7]" />
              Dimensi & Ukuran
            </h2>
            <span className="text-[11px] text-slate-500 tabular-nums">A1 (59.4 x 84.1 cm)</span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3.5 space-y-3">
            <div>
              <div className="text-[11px] font-semibold text-slate-600 mb-2">
                Preset Standar Poster Kampus:
              </div>
              <div className="grid grid-cols-4 gap-2">
                {(
                  [
                    { id: 'A3+', sub: '32×48 cm' },
                    { id: 'A2', sub: '42×59 cm' },
                    { id: 'A1', sub: '59×84 cm' },
                    { id: 'A0', sub: '84×118 cm' },
                  ] as const
                ).map((d) => {
                  const active = !customOpen && dimension === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setCustomOpen(false);
                        setDimension(d.id);
                      }}
                      className={`py-2 px-1 rounded-xl border text-center transition cursor-pointer ${
                        active
                          ? 'border-[#F96302] bg-[#FFF8F3] ring-1 ring-[#F96302]'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div
                        className={`text-[13px] font-extrabold ${
                          active ? 'text-[#F96302]' : 'text-slate-900'
                        }`}
                      >
                        {d.id}
                      </div>
                      <div
                        className={`text-[10px] tabular-nums ${
                          active ? 'text-[#EA580C]' : 'text-slate-500'
                        }`}
                      >
                        {d.sub}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-semibold text-slate-600 mb-2">
                Preset Banner Display & Spanduk:
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCustomOpen(false);
                    setDimension('xbanner');
                  }}
                  className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                    !customOpen && dimension === 'xbanner'
                      ? 'border-[#F96302] bg-[#FFF8F3] ring-1 ring-[#F96302]'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="text-[12.5px] font-bold text-slate-900">X-Banner</div>
                  <div className="text-[10.5px] text-slate-500 tabular-nums">60 x 160 cm</div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCustomOpen(false);
                    setDimension('rollup');
                  }}
                  className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                    !customOpen && dimension === 'rollup'
                      ? 'border-[#F96302] bg-[#FFF8F3] ring-1 ring-[#F96302]'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="text-[12.5px] font-bold text-slate-900">Roll Up Banner</div>
                  <div className="text-[10.5px] text-slate-500 tabular-nums">60 x 160 cm</div>
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 overflow-hidden">
              <button
                type="button"
                onClick={() => setCustomOpen((v) => !v)}
                className="w-full px-3 py-2.5 flex items-center justify-between text-[12px] font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                <span>Spanduk Custom (Panjang × Lebar)</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 transition-transform ${
                    customOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {customOpen && (
                <div className="px-3 pb-3 pt-1 grid grid-cols-2 gap-2 border-t border-slate-100">
                  <div>
                    <label className="text-[10.5px] text-slate-500">Panjang (cm)</label>
                    <input
                      type="number"
                      min={30}
                      max={1000}
                      value={customWidth}
                      onChange={(e) => setCustomWidth(Math.max(30, Number(e.target.value)))}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-[12px] font-bold tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="text-[10.5px] text-slate-500">Lebar (cm)</label>
                    <input
                      type="number"
                      min={30}
                      max={500}
                      value={customHeight}
                      onChange={(e) => setCustomHeight(Math.max(30, Number(e.target.value)))}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-[12px] font-bold tabular-nums"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Finishing & Aksesori Display */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[14px] font-extrabold text-slate-900 flex items-center gap-1.5">
              <Wrench className="w-4 h-4 text-emerald-600" />
              Finishing & Aksesori Display
            </h2>
            <span className="text-[11px] text-slate-500">Pilihan Dudukan</span>
          </div>

          <div className="space-y-2.5">
            {(
              [
                {
                  id: 'none',
                  title: 'Tanpa Rangka (Hanya Bahan Cetak)',
                  desc: 'Sudah dipotong rapi sesuai pola / pinggiran bersih',
                  price: 'Rp0',
                },
                {
                  id: 'xbanner',
                  title: 'Plus Rangka X-Banner Fiber Kokoh',
                  desc: 'Termasuk sarung tas jinjing & 4 sudut kait ring',
                  price: '+Rp45.000',
                },
                {
                  id: 'rollup',
                  title: 'Plus Roll Up Stand Aluminium',
                  desc: 'Bahan aluminium kokoh mewah + tas kanvas',
                  price: '+Rp90.000',
                },
              ] as const
            ).map((opt) => {
              const active = stand === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStand(opt.id)}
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
                      <div className="text-[13px] font-bold text-slate-900">{opt.title}</div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{opt.desc}</p>
                    </div>
                  </div>
                  <span
                    className={`text-[12px] font-extrabold tabular-nums shrink-0 ${
                      opt.id === 'none' ? 'text-slate-600' : 'text-[#EA580C]'
                    }`}
                  >
                    {opt.price}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 bg-white rounded-2xl border border-slate-200/80 p-3.5 space-y-2">
            <div className="text-[11.5px] font-bold text-slate-800">
              Pilihan Lubang & Pengait Spanduk:
            </div>
            <button
              type="button"
              onClick={() => setGrommet('mata-ayam')}
              className="w-full flex items-center justify-between py-1 text-left cursor-pointer"
            >
              <span className="flex items-center gap-2 text-[12px] text-slate-800">
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    grommet === 'mata-ayam'
                      ? 'border-[#F96302] bg-[#F96302]'
                      : 'border-slate-300'
                  }`}
                >
                  {grommet === 'mata-ayam' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                Mata Ayam / Ring Logam Tiap Sudut
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                Gratis
              </span>
            </button>
            <button
              type="button"
              onClick={() => setGrommet('selongsong')}
              className="w-full flex items-center justify-between py-1 text-left cursor-pointer"
            >
              <span className="flex items-center gap-2 text-[12px] text-slate-800">
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    grommet === 'selongsong'
                      ? 'border-[#F96302] bg-[#F96302]'
                      : 'border-slate-300'
                  }`}
                >
                  {grommet === 'selongsong' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </span>
                Selongsong Pipa / Kayu (Kanan-Kiri / Atas-Bawah)
              </span>
              <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold">
                Gratis
              </span>
            </button>
          </div>
        </section>

        {/* Jumlah Cetak */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 flex items-center justify-between">
          <div>
            <h2 className="text-[14px] font-extrabold text-slate-900">Jumlah Cetak</h2>
            <p className="text-[11px] text-slate-500">Minimal pemesanan 1 lembar</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-6 text-center text-[15px] font-extrabold tabular-nums">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Priority Callout */}
        <div className="rounded-2xl bg-[#EFF6FF] border border-blue-100 p-3.5 flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-[#1D61E7] text-white flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4 fill-current" />
          </div>
          <div>
            <div className="text-[12.5px] font-extrabold text-slate-900">
              Layanan Prioritas Mahasiswa
            </div>
            <p className="text-[11px] text-[#1D61E7] leading-snug mt-0.5">
              Selesai dalam 3-4 jam kerja. Bisa kirim instan ke gerbang kampus / lab arsitektur.
            </p>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 mt-6 flex items-center justify-between gap-3 shadow-[0_-6px_20px_rgba(15,23,42,0.06)]">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">
              ESTIMASI TOTAL
            </span>
            <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[9.5px] font-bold">
              Hemat 10%
            </span>
          </div>
          <div className="text-[20px] font-extrabold text-[#B45309] tabular-nums leading-tight">
            {formatRupiah(totalPrice)}
          </div>
          <div className="text-[10px] text-slate-500">Sudah termasuk PPN & Packing Tabung</div>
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
