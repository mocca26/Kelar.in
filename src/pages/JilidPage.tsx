import React, { useState } from 'react';
import {
  BookOpen,
  ClipboardList,
  Layers,
  Menu,
  GraduationCap,
  Check,
  Ruler,
  FileText,
  ShieldCheck,
  ShoppingCart,
} from 'lucide-react';
import type { CartPrintItem } from '../types';
import { formatRupiah } from '../data/mockData';
import { ServiceHeader } from '../components/ServiceHeader';

interface JilidPageProps {
  onBack: () => void;
  onAddPrintItem: (item: Omit<CartPrintItem, 'id' | 'selected'>) => void;
}

export const JilidPage: React.FC<JilidPageProps> = ({ onBack, onAddPrintItem }) => {
  const [format, setFormat] = useState<'lakban' | 'spiral-wire' | 'spiral-plastic' | 'mika' | 'hardcover'>('spiral-wire');
  const [coverColor, setCoverColor] = useState('Biru Teknik');
  const [mikaLayer, setMikaLayer] = useState<'glossy' | 'doff'>('glossy');
  const [sheets, setSheets] = useState(85);
  const [source, setSource] = useState<'print-order' | 'physical'>('print-order');
  const [ribbon, setRibbon] = useState(false);
  const [goldCorners, setGoldCorners] = useState(false);

  const formatMap = {
    lakban: { name: 'Jilid Lakban Hitam', price: 3000 },
    'spiral-wire': { name: 'Spiral Kawat (Wire)', price: 8000 },
    'spiral-plastic': { name: 'Spiral Plastik', price: 6000 },
    mika: { name: 'Soft Cover Mika', price: 5000 },
    hardcover: { name: 'Hard Cover Skripsi / Tesis', price: 35000 },
  };

  const ringSpec =
    sheets <= 40
      ? 'Ring No. 5 (7.9 mm)'
      : sheets <= 100
      ? 'Ring No. 8 (12.7 mm)'
      : sheets <= 200
      ? 'Ring No. 12 (19.0 mm)'
      : 'Ring No. 16 (25.4 mm)';

  const totalPrice =
    formatMap[format].price + (ribbon ? 2000 : 0) + (goldCorners ? 2000 : 0);

  const colors = [
    { name: 'Biru Teknik', hex: '#0056D2' },
    { name: 'Hijau Daun', hex: '#15803D' },
    { name: 'Marun', hex: '#7F1D3A' },
    { name: 'Kuning', hex: '#EAB308' },
    { name: 'Hitam', hex: '#1E293B' },
  ];

  const handleSubmit = () => {
    onAddPrintItem({
      serviceType: 'jilid',
      fileName:
        source === 'print-order'
          ? 'Skripsi_Bab1-Bab5_Final_Fix.pdf'
          : 'Berkas Fisik Penjilidan',
      specs: [
        formatMap[format].name,
        `Sampul ${coverColor}`,
        mikaLayer === 'glossy' ? 'Mika Glossy' : 'Mika Doff',
      ],
      pagesSummary: `${sheets} Lembar`,
      price: totalPrice,
    });
  };

  return (
    <div className="pb-24">
      <ServiceHeader
        title="Layanan Penjilidan"
        subtitle="Jilid Skripsi, Proposal, Makalah & Laporan"
        badgeText="Ekspres"
        badgeVariant="blueDot"
        onBack={onBack}
      />

      <div className="px-4 pt-4 space-y-4">
        {/* 1. Pilih Format Jilid */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-[14px] font-extrabold text-slate-900">1. Pilih Format Jilid</h2>
              <p className="text-[11px] text-slate-500">
                Sesuaikan dengan standar format akademik atau kantor
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#FFEFE5] text-[#EA580C] text-[10.5px] font-bold">
              Wajib
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {(
              [
                {
                  id: 'lakban',
                  title: 'Jilid Lakban Hitam',
                  desc: 'Staples sisi samping + lakban tebal kain',
                  price: 'Rp3.000',
                  unit: '<50 lmbr',
                  icon: ClipboardList,
                },
                {
                  id: 'spiral-wire',
                  title: 'Spiral Kawat (Wire)',
                  desc: 'Dapat dibuka 360°, rapi untuk presentasi',
                  price: 'Rp8.000',
                  unit: 'A4 / F4',
                  badge: '★ Populer',
                  icon: BookOpen,
                },
                {
                  id: 'spiral-plastic',
                  title: 'Spiral Plastik',
                  desc: 'Ekonomis, lembar mudah diganti/ditambah',
                  price: 'Rp6.000',
                  unit: 'Modul',
                  icon: Menu,
                },
                {
                  id: 'mika',
                  title: 'Soft Cover Mika',
                  desc: 'Depan mika bening + belakang buffalo tebal',
                  price: 'Rp5.000',
                  unit: 'Proposal',
                  icon: Layers,
                },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const active = format === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFormat(opt.id)}
                  className={`relative rounded-2xl border p-3 text-left flex flex-col justify-between transition cursor-pointer ${
                    active
                      ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  {'badge' in opt && opt.badge && (
                    <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-[#1D61E7] text-white text-[9.5px] font-bold shadow-xs">
                      {opt.badge}
                    </span>
                  )}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                          active ? 'bg-blue-100 text-[#1D61E7]' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          active ? 'border-[#1D61E7] bg-[#1D61E7] text-white' : 'border-slate-300'
                        }`}
                      >
                        {active && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                    </div>
                    <div className="text-[12.5px] font-extrabold text-slate-900 leading-snug">
                      {opt.title}
                    </div>
                    <p className="text-[10.5px] text-slate-500 mt-1 leading-snug">{opt.desc}</p>
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between">
                    <span
                      className={`text-[14px] font-extrabold tabular-nums ${
                        active ? 'text-[#1D61E7]' : 'text-slate-900'
                      }`}
                    >
                      {opt.price}
                    </span>
                    <span className="text-[10px] text-slate-400">{opt.unit}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Full width Hard Cover */}
          <button
            type="button"
            onClick={() => setFormat('hardcover')}
            className={`mt-3 relative w-full rounded-2xl border p-3.5 text-left transition cursor-pointer ${
              format === 'hardcover'
                ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                : 'border-slate-200 bg-white'
            }`}
          >
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#9A3412] text-white text-[9.5px] font-bold mb-2">
              <GraduationCap className="w-3 h-3" />
              Standar Universitas
            </span>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFF2E8] text-[#EA580C] flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13.5px] font-extrabold text-slate-900">
                  Hard Cover Skripsi / Tesis
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Karton tebal No. 30, hotprint foil emas timbul (emboss), pita pembatas terpasang
                </p>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between">
              <span className="text-[15px] font-extrabold text-[#B45309] tabular-nums">
                Rp35.000
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                Proses 1 Hari
              </span>
            </div>
          </button>
        </section>

        {/* 2. Detail Cover & Warna Sampul */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-3.5">
          <div>
            <h2 className="text-[14px] font-extrabold text-slate-900">
              2. Detail Cover & Warna Sampul
            </h2>
            <p className="text-[11px] text-slate-500">
              Pilih warna karton buffalo / linen sesuai ketentuan fakultas
            </p>
          </div>

          <div>
            <div className="text-[11.5px] font-bold text-slate-800 mb-2.5">
              Warna Sampul / Buffalo:
            </div>
            <div className="flex items-center justify-between gap-2">
              {colors.map((c) => {
                const selected = coverColor === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setCoverColor(c.name)}
                    className="flex flex-col items-center gap-1.5 cursor-pointer"
                  >
                    <span
                      className={`w-10 h-10 rounded-full transition ${
                        selected ? 'ring-2 ring-offset-2 ring-[#1D61E7] scale-105' : ''
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                    <span
                      className={`text-[10px] ${
                        selected ? 'font-bold text-[#1D61E7]' : 'text-slate-600'
                      }`}
                    >
                      {c.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="text-[11.5px] font-bold text-slate-800 mb-2">
              Pilihan Lapisan Plastik Mika:
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setMikaLayer('glossy')}
                className={`rounded-xl border p-2.5 flex items-start gap-2 text-left cursor-pointer ${
                  mikaLayer === 'glossy'
                    ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                    : 'border-slate-200'
                }`}
              >
                <span
                  className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    mikaLayer === 'glossy' ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                  }`}
                >
                  {mikaLayer === 'glossy' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                <div>
                  <div className="text-[11.5px] font-bold text-slate-900">Mika Bening Glossy</div>
                  <div className="text-[10px] text-slate-500">Jernih & berkilau</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setMikaLayer('doff')}
                className={`rounded-xl border p-2.5 flex items-start gap-2 text-left cursor-pointer ${
                  mikaLayer === 'doff'
                    ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                    : 'border-slate-200'
                }`}
              >
                <span
                  className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    mikaLayer === 'doff' ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                  }`}
                >
                  {mikaLayer === 'doff' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                <div>
                  <div className="text-[11.5px] font-bold text-slate-900">Mika Buram (Doff)</div>
                  <div className="text-[10px] text-slate-500">Anti-pantul & elegan</div>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* 3. Jumlah Lembar Dokumen */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[14px] font-extrabold text-slate-900">
                3. Jumlah Lembar Dokumen
              </h2>
              <p className="text-[11px] text-slate-500">
                Menentukan diameter ring kawat / tebal punggung jilid
              </p>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-[#FFF2E8] text-[#F96302] font-extrabold text-[15px] tabular-nums shrink-0">
              {sheets} <span className="text-[10px] font-semibold">Lembar</span>
            </div>
          </div>

          <input
            type="range"
            min={10}
            max={350}
            value={sheets}
            onChange={(e) => setSheets(Number(e.target.value))}
            aria-label="Jumlah lembar dokumen"
            className="w-full accent-[#F96302] cursor-pointer"
          />
          <div className="flex items-center justify-between text-[10px] text-slate-500">
            <span>Tipis (10 lbr)</span>
            <span>Standar (~85 lbr)</span>
            <span>Tebal (350+ lbr)</span>
          </div>

          <div className="rounded-xl bg-[#EFF6FF] border border-blue-100 px-3 py-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[11px] text-slate-700">
              <Ruler className="w-4 h-4 text-[#1D61E7] shrink-0" />
              <span>
                Estimasi Diameter Spiral:{' '}
                <strong className="text-[#1D61E7]">{ringSpec}</strong>
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-white text-slate-700 text-[10px] font-bold shrink-0">
              Presisi Pas
            </span>
          </div>
        </section>

        {/* 4. Sumber Berkas Dokumen */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-2.5">
          <div>
            <h2 className="text-[14px] font-extrabold text-slate-900">
              4. Sumber Berkas Dokumen
            </h2>
            <p className="text-[11px] text-slate-500">
              Tentukan berkas mana yang akan dikerjakan tim Kelar.in
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSource('print-order')}
            className={`w-full rounded-xl border p-3 text-left transition cursor-pointer ${
              source === 'print-order'
                ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                : 'border-slate-200'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <span
                  className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    source === 'print-order' ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                  }`}
                >
                  {source === 'print-order' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                <div>
                  <div className="text-[12.5px] font-extrabold text-slate-900">
                    Cetak dari Pesanan Print Saya
                  </div>
                  <p className="text-[10.5px] text-slate-600 mt-0.5 leading-snug">
                    Jilid langsung digabung dengan dokumen PDF yang sudah Anda masukkan di keranjang
                    print Kelar.in.
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#1D61E7] text-white text-[9.5px] font-bold shrink-0">
                Satu Antrean
              </span>
            </div>
            <div className="mt-2 ml-6 rounded-lg bg-white border border-blue-100 px-2.5 py-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#1D61E7]">
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Skripsi_Bab1-Bab5_Final_Fix.pdf ({sheets} Hal)</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSource('physical')}
            className={`w-full rounded-xl border p-3 text-left transition cursor-pointer ${
              source === 'physical'
                ? 'border-[#1D61E7] bg-[#F5F8FF] ring-1 ring-[#1D61E7]'
                : 'border-slate-200'
            }`}
          >
            <div className="flex items-start gap-2.5">
              <span
                className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  source === 'physical' ? 'border-[#1D61E7] bg-[#1D61E7]' : 'border-slate-300'
                }`}
              >
                {source === 'physical' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
              </span>
              <div>
                <div className="text-[12.5px] font-extrabold text-slate-900">
                  Saya Serahkan Berkas Fisik
                </div>
                <p className="text-[10.5px] text-slate-500 mt-0.5 leading-snug">
                  Kertas sudah Anda cetak sendiri. Kurir Kelar.in akan menjemput berkas di kost /
                  drop point kampus Anda.
                </p>
                <span className="inline-block mt-1.5 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[9.5px] font-bold">
                  Pick-up gratis radius 2 KM
                </span>
              </div>
            </div>
          </button>
        </section>

        {/* 5. Aksesoris Tambahan */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-2.5">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-[14px] font-extrabold text-slate-900">
                5. Aksesoris Tambahan (Add-on)
              </h2>
              <p className="text-[11px] text-slate-500">
                Sentuhan mewah dan pelindung fisik dokumen
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-semibold">
              Opsional
            </span>
          </div>

          <label className="rounded-xl border border-slate-200 p-3 flex items-center justify-between gap-2 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <input
                type="checkbox"
                checked={ribbon}
                onChange={(e) => setRibbon(e.target.checked)}
                className="w-4 h-4 rounded accent-[#1D61E7]"
              />
              <div>
                <div className="text-[12.5px] font-bold text-slate-900">Pita Pembatas Satin</div>
                <div className="text-[10.5px] text-slate-500">
                  Pita satin terpasang di punggung (Warna Emas/Biru)
                </div>
              </div>
            </div>
            <span className="text-[12px] font-extrabold text-[#F96302] tabular-nums shrink-0">
              +Rp2.000
            </span>
          </label>

          <label className="rounded-xl border border-slate-200 p-3 flex items-center justify-between gap-2 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <input
                type="checkbox"
                checked={goldCorners}
                onChange={(e) => setGoldCorners(e.target.checked)}
                className="w-4 h-4 rounded accent-[#1D61E7]"
              />
              <div>
                <div className="text-[12.5px] font-bold text-slate-900">
                  Sudut Besi Siku Emas (4 Pcs)
                </div>
                <div className="text-[10.5px] text-slate-500">
                  Melindungi sudut buku dari tekukan dan benturan
                </div>
              </div>
            </div>
            <span className="text-[12px] font-extrabold text-[#F96302] tabular-nums shrink-0">
              +Rp2.000
            </span>
          </label>
        </section>

        {/* Guarantee */}
        <div className="rounded-2xl bg-[#EFF6FF] border border-blue-100 p-3.5 flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-[#1D61E7] shrink-0 mt-0.5" />
          <div className="text-[11px] text-slate-700 leading-relaxed">
            <div className="font-bold text-slate-900">Jaminan Sesuai Pedoman TA/Skripsi</div>
            Format margin potong aman (tidak terpotong tulisan) & punggung jilid rapi.
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 mt-6 flex items-center justify-between gap-3 shadow-[0_-6px_20px_rgba(15,23,42,0.06)]">
        <div className="min-w-0">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1">
            TOTAL JILID <span className="text-emerald-600">• 1 Dokumen</span>
          </div>
          <div className="text-[20px] font-extrabold text-slate-900 tabular-nums leading-tight">
            {formatRupiah(totalPrice)}
          </div>
          <div className="text-[10px] text-slate-500 truncate">
            Termasuk {mikaLayer === 'glossy' ? 'mika glossy' : 'mika doff'} & finishing rapi
          </div>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="px-4 py-3 rounded-2xl bg-[#F96302] hover:bg-[#E55800] text-white text-[13px] font-extrabold flex items-center gap-1.5 shadow-md shadow-orange-500/20 active:scale-95 transition cursor-pointer shrink-0"
        >
          <ShoppingCart className="w-4 h-4" />
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
};
