import React, { useState } from 'react';
import {
  ArrowLeft,
  Trash2,
  Zap,
  Scissors,
  Layers,
  Paintbrush,
  FileText,
  SlidersHorizontal,
  Send,
  Bike,
  ReceiptText,
  QrCode,
  Building2,
  Minus,
  Plus,
  ArrowRight,
  Compass,
  Printer,
  Check,
  ShoppingBag,
} from 'lucide-react';
import type { CartAtkItem, CartPrintItem, DeliveryLocation, ScreenId } from '../types';
import { DELIVERY_LOCATIONS, formatRupiah } from '../data/mockData';

interface KeranjangPageProps {
  atkItems: CartAtkItem[];
  printItems: CartPrintItem[];
  selectedLocation: DeliveryLocation;
  onSelectLocation: (loc: DeliveryLocation) => void;
  onToggleAtk: (id: string) => void;
  onToggleAllAtk: () => void;
  onUpdateAtkQty: (id: string, delta: number) => void;
  onTogglePrint: (id: string) => void;
  onToggleAllPrint: () => void;
  onToggleAll: () => void;
  onDeleteSelected: () => void;
  onEditPrintItem: (item: CartPrintItem) => void;
  onCheckout: (total: number, method: string) => void;
  onBack: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export const KeranjangPage: React.FC<KeranjangPageProps> = ({
  atkItems,
  printItems,
  selectedLocation,
  onSelectLocation,
  onToggleAtk,
  onToggleAllAtk,
  onUpdateAtkQty,
  onTogglePrint,
  onToggleAllPrint,
  onToggleAll,
  onDeleteSelected,
  onEditPrintItem,
  onCheckout,
  onBack,
  onNavigate,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'qris' | 'bank'>('qris');
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  const selectedAtk = atkItems.filter((i) => i.selected);
  const selectedPrint = printItems.filter((i) => i.selected);
  const atkSubtotal = selectedAtk.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const printSubtotal = selectedPrint.reduce((sum, i) => sum + i.price, 0);
  const shippingFee = selectedAtk.length > 0 || selectedPrint.length > 0 ? 3000 : 0;
  const grandTotal = atkSubtotal + printSubtotal + shippingFee;

  const allAtkChecked = atkItems.length > 0 && selectedAtk.length === atkItems.length;
  const allPrintChecked = printItems.length > 0 && selectedPrint.length === printItems.length;
  const allChecked =
    (atkItems.length > 0 || printItems.length > 0) &&
    selectedAtk.length === atkItems.length &&
    selectedPrint.length === printItems.length;

  const categoriesCount = (atkItems.length > 0 ? 1 : 0) + (printItems.length > 0 ? 1 : 0);

  const renderAtkIcon = (iconType: CartAtkItem['iconType']) => {
    switch (iconType) {
      case 'scissors':
        return <Scissors className="w-5 h-5 text-slate-600" />;
      case 'layers':
        return <Layers className="w-5 h-5 text-slate-600" />;
      case 'brush':
        return <Paintbrush className="w-5 h-5 text-slate-600" />;
      default:
        return <ShoppingBag className="w-5 h-5 text-slate-600" />;
    }
  };

  return (
    <div className="pb-28">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali"
            className="w-10 h-10 -ml-1 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-[16px] font-extrabold text-slate-900 leading-tight">
              Keranjang Kamu
            </h1>
            <p className="text-[11px] text-[#B45309] font-semibold">
              {categoriesCount} Kategori Tergabung
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleAll}
            className="text-[12px] font-bold text-[#1D61E7] hover:underline px-2 py-1 cursor-pointer"
          >
            {allChecked ? 'Batal Pilih' : 'Pilih Semua'}
          </button>
          <button
            type="button"
            onClick={onDeleteSelected}
            aria-label="Hapus item terpilih"
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="px-4 pt-3.5 space-y-3.5">
        {/* Promo Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#FFF4EB] via-[#FFF9F2] to-[#ECFDF5] border border-orange-200/60 p-3.5 flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-[#F96302] text-white flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4 fill-current" />
          </div>
          <div className="min-w-0">
            <div className="text-[12.5px] font-extrabold text-slate-900 leading-snug">
              <span className="text-[#C2410C]">🎉 Hemat!</span> Pesanan belanja & cetak digabung
              dalam 1 kurir same-day
            </div>
            <p className="text-[11px] text-slate-600 mt-0.5">
              1 transaksi checkout, tanpa bayar ongkir dobel antar vendor.
            </p>
          </div>
        </div>

        {atkItems.length === 0 && printItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
            <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h2 className="text-[15px] font-extrabold text-slate-900">Keranjang Masih Kosong</h2>
            <p className="text-[12px] text-slate-500 mt-1">
              Tambahkan perlengkapan ATK atau dokumen cetak kilat dulu yuk!
            </p>
            <div className="mt-4 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('belanja')}
                className="px-4 py-2.5 rounded-xl bg-[#F96302] text-white text-[12px] font-bold cursor-pointer"
              >
                Belanja ATK
              </button>
              <button
                type="button"
                onClick={() => onNavigate('cetak')}
                className="px-4 py-2.5 rounded-xl bg-[#1D61E7] text-white text-[12px] font-bold cursor-pointer"
              >
                Cetak Dokumen
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Group 1: BELANJA ATK & MAKET */}
            {atkItems.length > 0 && (
              <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={onToggleAllAtk}
                      aria-label="Pilih semua ATK"
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition cursor-pointer ${
                        allAtkChecked
                          ? 'bg-[#F96302] text-white'
                          : 'border-2 border-slate-300 bg-white'
                      }`}
                    >
                      {allAtkChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>
                    <span className="px-2.5 py-1 rounded-lg bg-[#FFF2E8] text-[#C2410C] text-[10.5px] font-extrabold uppercase tracking-wide flex items-center gap-1">
                      <Compass className="w-3 h-3" />
                      BELANJA ATK & MAKET
                    </span>
                  </div>
                  <span className="text-[13px] font-extrabold text-[#B45309] tabular-nums">
                    {formatRupiah(atkSubtotal)}
                  </span>
                </div>

                <div className="space-y-3">
                  {atkItems.map((item) => {
                    const rowSubtotal = item.unitPrice * item.quantity;
                    return (
                      <div key={item.id} className="flex items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <button
                            type="button"
                            onClick={() => onToggleAtk(item.id)}
                            aria-label={`Pilih ${item.name}`}
                            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition cursor-pointer ${
                              item.selected
                                ? 'bg-[#F96302] text-white'
                                : 'border-2 border-slate-300 bg-white'
                            }`}
                          >
                            {item.selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </button>

                          <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                            {renderAtkIcon(item.iconType)}
                          </div>

                          <div className="min-w-0">
                            <div className="text-[13.5px] font-extrabold text-slate-900 truncate">
                              {item.name}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">{item.subtitle}</div>
                            <div className="text-[13px] font-extrabold text-[#B45309] tabular-nums mt-0.5">
                              {formatRupiah(rowSubtotal)}
                              {item.quantity > 1 && (
                                <span className="text-[10.5px] font-medium text-slate-500 ml-1">
                                  (@{formatRupiah(item.unitPrice)})
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-full px-1.5 py-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateAtkQty(item.id, -1)}
                            aria-label="Kurangi jumlah"
                            className="w-6 h-6 rounded-full flex items-center justify-center text-slate-600 hover:bg-white cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-4 text-center text-[12px] font-extrabold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateAtkQty(item.id, 1)}
                            aria-label="Tambah jumlah"
                            className="w-6 h-6 rounded-full flex items-center justify-center text-slate-600 hover:bg-white cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Group 2: PESANAN CETAK DOKUMEN */}
            {printItems.length > 0 && (
              <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={onToggleAllPrint}
                      aria-label="Pilih semua dokumen cetak"
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition cursor-pointer ${
                        allPrintChecked
                          ? 'bg-[#1D61E7] text-white'
                          : 'border-2 border-slate-300 bg-white'
                      }`}
                    >
                      {allPrintChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>
                    <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#1D61E7] text-[10.5px] font-extrabold uppercase tracking-wide flex items-center gap-1">
                      <Printer className="w-3 h-3" />
                      PESANAN CETAK DOKUMEN
                    </span>
                  </div>
                  <span className="text-[13px] font-extrabold text-[#1D61E7] tabular-nums">
                    {formatRupiah(printSubtotal)}
                  </span>
                </div>

                <div className="space-y-3">
                  {printItems.map((item) => (
                    <div key={item.id} className="flex items-start justify-between gap-2.5">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <button
                          type="button"
                          onClick={() => onTogglePrint(item.id)}
                          aria-label={`Pilih ${item.fileName}`}
                          className={`mt-1 w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition cursor-pointer ${
                            item.selected
                              ? 'bg-[#1D61E7] text-white'
                              : 'border-2 border-slate-300 bg-white'
                          }`}
                        >
                          {item.selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </button>

                        <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#1D61E7] flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>

                        <div className="min-w-0">
                          <div className="text-[13px] font-extrabold text-slate-900 truncate">
                            {item.fileName}
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {item.specs.map((sp) => (
                              <span
                                key={sp}
                                className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-semibold"
                              >
                                {sp}
                              </span>
                            ))}
                          </div>
                          <div className="mt-2 flex items-center gap-1.5 text-[12.5px]">
                            <span className="font-extrabold text-[#1D61E7] tabular-nums">
                              {formatRupiah(item.price)}
                            </span>
                            <span className="text-[11px] text-slate-500">
                              • {item.pagesSummary}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onEditPrintItem(item)}
                        aria-label="Ubah pengaturan cetak"
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-[#1D61E7] hover:bg-blue-50 cursor-pointer shrink-0"
                      >
                        <SlidersHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Lokasi Antar Kampus */}
            <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#FFF2E8] text-[#F96302] flex items-center justify-center">
                    <Send className="w-3.5 h-3.5" />
                  </div>
                  <h2 className="text-[13.5px] font-extrabold text-slate-900">
                    Lokasi Antar Kampus
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLocationPicker((v) => !v)}
                  className="text-[12px] font-bold text-[#1D61E7] hover:underline cursor-pointer"
                >
                  Ubah Lokasi
                </button>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <div>
                      <div className="text-[13px] font-extrabold text-slate-900">
                        {selectedLocation.title}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {selectedLocation.detail}
                      </div>
                    </div>
                  </div>
                  {selectedLocation.isPrimary && (
                    <span className="px-2 py-0.5 rounded-md bg-[#EFF6FF] text-[#1D61E7] text-[10px] font-bold shrink-0">
                      Pilihan Utama
                    </span>
                  )}
                </div>

                <div className="mt-2.5 flex items-center gap-2 flex-wrap">
                  {DELIVERY_LOCATIONS.filter((l) => l.id !== selectedLocation.id).map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => onSelectLocation(loc)}
                      className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[10.5px] font-bold text-[#1D61E7] hover:bg-blue-50 cursor-pointer"
                    >
                      Ganti: {loc.label.split(' - ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {showLocationPicker && (
                <div className="space-y-1.5 pt-1">
                  {DELIVERY_LOCATIONS.map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => {
                        onSelectLocation(loc);
                        setShowLocationPicker(false);
                      }}
                      className={`w-full rounded-xl border p-2.5 text-left text-[11.5px] cursor-pointer ${
                        selectedLocation.id === loc.id
                          ? 'border-[#1D61E7] bg-blue-50/60 font-bold'
                          : 'border-slate-200'
                      }`}
                    >
                      <div>{loc.title}</div>
                      <div className="text-[10.5px] text-slate-500 font-normal">{loc.detail}</div>
                    </button>
                  ))}
                </div>
              )}

              <div className="rounded-xl border border-slate-200/80 p-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Bike className="w-4 h-4 text-[#1D61E7] shrink-0" />
                  <div>
                    <div className="text-[12px] font-bold text-slate-900">
                      Hari ini, pk 14.30 – 15.00
                    </div>
                    <div className="text-[10.5px] font-semibold text-[#1D61E7]">
                      Same Day Express Mahasiswa
                    </div>
                  </div>
                </div>
                <div className="text-right tabular-nums">
                  <div className="text-[10.5px] text-slate-400 line-through">Rp8.000</div>
                  <div className="text-[12.5px] font-extrabold text-[#B45309]">
                    {formatRupiah(shippingFee)}
                  </div>
                </div>
              </div>
            </section>

            {/* Ringkasan Satu Pintu */}
            <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-3">
              <h2 className="text-[14px] font-extrabold text-slate-900 flex items-center gap-2">
                <ReceiptText className="w-4 h-4 text-[#B45309]" />
                Ringkasan Satu Pintu
              </h2>

              <div className="space-y-2 text-[12px] text-slate-600 pb-3 border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <span>Subtotal Belanja ({selectedAtk.length} Item ATK)</span>
                  <span className="font-bold text-slate-800 tabular-nums">
                    {formatRupiah(atkSubtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Subtotal Jasa Cetak ({selectedPrint.length} Dokumen)</span>
                  <span className="font-bold text-slate-800 tabular-nums">
                    {formatRupiah(printSubtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    Biaya Pengantaran Same-Day
                    <span className="px-1.5 py-0.5 rounded bg-[#FFEFE5] text-[#C2410C] text-[9.5px] font-bold">
                      Diskon UI
                    </span>
                  </span>
                  <span className="font-bold text-slate-800 tabular-nums">
                    {formatRupiah(shippingFee)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[14px] font-extrabold text-slate-900">Total Pembayaran</span>
                <span className="text-[18px] font-extrabold text-[#B45309] tabular-nums">
                  {formatRupiah(grandTotal)}
                </span>
              </div>

              <div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                  METODE PEMBAYARAN CEPAT
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('qris')}
                    className={`rounded-xl border p-2.5 flex items-center gap-2 text-left cursor-pointer ${
                      paymentMethod === 'qris'
                        ? 'border-[#B45309] bg-[#FFFDFB] ring-1 ring-[#B45309]'
                        : 'border-slate-200'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        paymentMethod === 'qris'
                          ? 'border-[#B45309] bg-[#B45309]'
                          : 'border-slate-300'
                      }`}
                    >
                      {paymentMethod === 'qris' && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[12px] font-extrabold text-slate-900 flex items-center gap-1">
                        <QrCode className="w-3.5 h-3.5 text-[#B45309]" />
                        QRIS Instant
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">GoPay/OVO/Shopee</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank')}
                    className={`rounded-xl border p-2.5 flex items-center gap-2 text-left cursor-pointer ${
                      paymentMethod === 'bank'
                        ? 'border-[#B45309] bg-[#FFFDFB] ring-1 ring-[#B45309]'
                        : 'border-slate-200'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        paymentMethod === 'bank'
                          ? 'border-[#B45309] bg-[#B45309]'
                          : 'border-slate-300'
                      }`}
                    >
                      {paymentMethod === 'bank' && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[12px] font-extrabold text-slate-900 flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-600" />
                        Bank Kampus
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">VA BNI/Mandiri</div>
                    </div>
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
      </div>

      {/* Sticky Checkout Bar */}
      {(selectedAtk.length > 0 || selectedPrint.length > 0) && (
        <div className="fixed bottom-[64px] left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-6px_20px_rgba(15,23,42,0.06)]">
          <div>
            <div className="text-[10.5px] text-slate-500 font-medium">Total 1 Transaksi</div>
            <div className="text-[20px] font-extrabold text-[#B45309] tabular-nums leading-tight">
              {formatRupiah(grandTotal)}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onCheckout(grandTotal, paymentMethod === 'qris' ? 'QRIS Instant' : 'Bank Kampus VA')
            }
            className="flex-1 max-w-[230px] h-12 rounded-2xl bg-[#F96302] hover:bg-[#E55800] text-white text-[14px] font-extrabold flex items-center justify-center gap-2 shadow-md shadow-orange-500/20 active:scale-95 transition cursor-pointer"
          >
            Bayar Sekarang
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
