import React, { useMemo, useState } from 'react';
import {
  GraduationCap,
  ShoppingBag,
  Search,
  SlidersHorizontal,
  PenTool,
  Compass,
  Bike,
  ChevronDown,
  Wallet,
  Star,
  Plus,
  ArrowRight,
} from 'lucide-react';
import type { Product, ScreenId } from '../types';
import { CATALOG_PRODUCTS, formatRupiah } from '../data/mockData';
import { ProductThumb } from '../components/ProductThumb';

interface BelanjaPageProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  cartAtkCount: number;
  cartAtkSubtotal: number;
  onAddProduct: (product: Product) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const BelanjaPage: React.FC<BelanjaPageProps> = ({
  searchQuery,
  onSearchChange,
  cartCount,
  cartAtkCount,
  cartAtkSubtotal,
  onAddProduct,
  onNavigate,
}) => {
  const [category, setCategory] = useState<'Semua' | 'ATK Harian' | 'Bahan Maket & Seni'>('Semua');
  const [sortBy, setSortBy] = useState<'terlaris' | 'termurah' | 'rating'>('terlaris');
  const [onlyAffordable, setOnlyAffordable] = useState(false);
  const [onlyInstant, setOnlyInstant] = useState(false);

  const filteredProducts = useMemo(() => {
    let list = [...CATALOG_PRODUCTS];
    if (category !== 'Semua') {
      list = list.filter((p) => p.category === category);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tag.toLowerCase().includes(q) ||
          p.spec.toLowerCase().includes(q)
      );
    }
    if (onlyAffordable) {
      list = list.filter((p) => p.price <= 15000);
    }
    if (onlyInstant) {
      list = list.filter((p) => p.instantStock);
    }
    if (sortBy === 'termurah') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else {
      list.sort((a, b) => b.reviews - a.reviews);
    }
    return list;
  }, [category, searchQuery, onlyAffordable, onlyInstant, sortBy]);

  return (
    <div className="pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#F96302] flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <h1 className="text-[16px] font-extrabold text-slate-900 leading-tight truncate">
              Belanja Perlengkapan
            </h1>
            <p className="text-[11px] text-slate-500 truncate">
              ATK Studio & Kampus Siap Antar
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('keranjang')}
          aria-label="Buka Keranjang"
          className="relative w-10 h-10 rounded-xl bg-[#FFF2E8] text-[#F96302] flex items-center justify-center hover:bg-orange-100 transition cursor-pointer shrink-0"
        >
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F96302] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      <div className="px-4 pt-3.5 space-y-3.5">
        {/* Search Bar */}
        <div className="flex items-center bg-white rounded-2xl border border-slate-200/80 shadow-xs px-3.5 h-11">
          <Search className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari foam board, cutter, balsa, kertas..."
            className="w-full text-[13px] text-slate-800 placeholder:text-slate-400 bg-transparent focus:outline-none"
          />
          <button
            type="button"
            onClick={() => {
              setOnlyAffordable((prev) => !prev);
            }}
            aria-label="Toggle filter cepat"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setCategory('Semua')}
            className={`px-4 py-2 rounded-full text-[12px] font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
              category === 'Semua'
                ? 'bg-[#0F172A] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Semua
          </button>
          <button
            type="button"
            onClick={() => setCategory('ATK Harian')}
            className={`px-3.5 py-2 rounded-full text-[12px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition cursor-pointer ${
              category === 'ATK Harian'
                ? 'bg-[#0F172A] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <PenTool className="w-3.5 h-3.5 text-[#1D61E7]" />
            ATK Harian
          </button>
          <button
            type="button"
            onClick={() => setCategory('Bahan Maket & Seni')}
            className={`px-3.5 py-2 rounded-full text-[12px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition cursor-pointer ${
              category === 'Bahan Maket & Seni'
                ? 'bg-[#0F172A] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-[#F96302]" />
            Bahan Maket & Seni
          </button>
        </div>

        {/* Same Day Banner */}
        <div className="rounded-2xl bg-[#FFF6EE] border border-orange-200/70 p-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F96302] text-white flex items-center justify-center shrink-0">
            <Bike className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2 py-0.5 rounded-md bg-[#F96302] text-white text-[10px] font-extrabold uppercase tracking-wide">
                SAME DAY
              </span>
              <span className="text-[12.5px] font-extrabold text-slate-900">
                Antar ke Kampus & Kosan
              </span>
            </div>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Pesan s/d <strong className="text-[#EA580C]">16:00 WIB</strong> langsung tiba hari ini juga.
            </p>
          </div>
        </div>

        {/* Sort & Filter Row */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <div className="relative shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'terlaris' | 'termurah' | 'rating')}
              aria-label="Urutkan produk"
              className="appearance-none bg-white border border-slate-200 rounded-xl pl-3 pr-7 py-2 text-[11.5px] font-bold text-slate-800 cursor-pointer focus:outline-none"
            >
              <option value="terlaris">Urutkan: Terlaris</option>
              <option value="termurah">Urutkan: Termurah</option>
              <option value="rating">Urutkan: Rating</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <button
            type="button"
            onClick={() => setOnlyAffordable((v) => !v)}
            className={`px-3 py-2 rounded-xl border text-[11.5px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
              onlyAffordable
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            <Wallet className="w-3.5 h-3.5 text-emerald-600" />
            Harga Terjangkau
          </button>

          <button
            type="button"
            onClick={() => setOnlyInstant((v) => !v)}
            className={`px-3 py-2 rounded-xl border text-[11.5px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
              onlyInstant
                ? 'bg-teal-50 border-teal-300 text-teal-800'
                : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-teal-500" />
            Stok Instan
          </button>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
            <p className="text-[14px] font-bold text-slate-800">Produk tidak ditemukan</p>
            <p className="text-[12px] text-slate-500 mt-1">
              Coba hapus kata kunci pencarian atau ubah filter kategori.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                setCategory('Semua');
                setOnlyAffordable(false);
                setOnlyInstant(false);
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-[#F96302] text-white text-[12px] font-bold cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-200/75 shadow-xs p-2.5 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-32 rounded-xl overflow-hidden bg-slate-100">
                    <ProductThumb imageKey={product.imageKey} alt={product.name} />
                    {product.badge && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#F96302] text-white text-[9.5px] font-extrabold tracking-wide">
                        {product.badge}
                      </span>
                    )}
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-white/95 text-slate-800 text-[10px] font-bold shadow-xs">
                      {product.tag}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center gap-1 text-[11px]">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="font-bold text-slate-800 tabular-nums">
                      {product.rating.toFixed(1)}
                    </span>
                    <span className="text-slate-400 tabular-nums">({product.reviews})</span>
                  </div>

                  <h2 className="mt-1 text-[13px] font-extrabold text-slate-900 leading-snug line-clamp-2">
                    {product.name}
                  </h2>
                  <p className="mt-0.5 text-[11px] text-slate-500 truncate">{product.spec}</p>
                </div>

                <div className="mt-3 flex items-end justify-between gap-1">
                  <div>
                    <div className="text-[10px] text-slate-400 font-medium">
                      {product.priceUnit || 'Harga'}
                    </div>
                    <div className="text-[14.5px] font-extrabold text-[#F96302] tabular-nums leading-tight">
                      {formatRupiah(product.price)}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddProduct(product)}
                    aria-label={`Tambah ${product.name}`}
                    className="w-9 h-9 rounded-xl bg-[#F96302] hover:bg-[#E55800] text-white flex items-center justify-center active:scale-95 transition cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Cart Summary Bar */}
      {cartAtkCount > 0 && (
        <div className="fixed bottom-[74px] left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[406px] z-30">
          <div className="rounded-2xl bg-[#0F172A] text-white px-3.5 py-2.5 shadow-xl flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#F96302] flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-[11.5px] font-bold leading-tight truncate">
                  {cartAtkCount} Barang di Keranjang
                </div>
                <div className="text-[13px] font-extrabold tabular-nums">
                  {formatRupiah(cartAtkSubtotal)}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline-flex items-center gap-1 text-[10.5px] font-semibold text-teal-300">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                Instant Express
              </span>
              <button
                type="button"
                onClick={() => onNavigate('keranjang')}
                className="px-3.5 py-2 rounded-xl bg-[#F96302] hover:bg-[#E55800] text-white text-[12px] font-bold flex items-center gap-1 cursor-pointer active:scale-95 transition"
              >
                Lihat Keranjang
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
