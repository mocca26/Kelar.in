import React, { useState } from 'react';
import { CheckCircle2, X, Send } from 'lucide-react';
import type {
  ActiveOrder,
  CartAtkItem,
  CartPrintItem,
  DeliveryLocation,
  MainTabId,
  OrderHistoryItem,
  Product,
  ScreenId,
  UserProfile,
} from './types';
import {
  DELIVERY_LOCATIONS,
  INITIAL_ACTIVE_ORDER,
  INITIAL_CART_ATK,
  INITIAL_CART_PRINT,
  INITIAL_ORDER_HISTORY,
  INITIAL_USER,
  formatRupiah,
} from './data/mockData';
import { BottomNav } from './components/BottomNav';
import { BerandaPage } from './pages/BerandaPage';
import { BelanjaPage } from './pages/BelanjaPage';
import { CetakKilatPage } from './pages/CetakKilatPage';
import { PrintDokumenPage } from './pages/PrintDokumenPage';
import { FotokopiPage } from './pages/FotokopiPage';
import { JilidPage } from './pages/JilidPage';
import { LaminatingPage } from './pages/LaminatingPage';
import { BannerPosterPage } from './pages/BannerPosterPage';
import { KeranjangPage } from './pages/KeranjangPage';
import { TrackingPage } from './pages/TrackingPage';
import { ProfilPage } from './pages/ProfilPage';

const MAIN_TABS: MainTabId[] = ['beranda', 'belanja', 'cetak', 'riwayat', 'profil'];

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('beranda');
  const [prevScreen, setPrevScreen] = useState<ScreenId>('beranda');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [searchQuery, setSearchQuery] = useState('');
  const [promoClaimed, setPromoClaimed] = useState(false);

  const [atkCart, setAtkCart] = useState<CartAtkItem[]>(INITIAL_CART_ATK);
  const [printCart, setPrintCart] = useState<CartPrintItem[]>(INITIAL_CART_PRINT);
  const [selectedLocation, setSelectedLocation] = useState<DeliveryLocation>(
    DELIVERY_LOCATIONS[0]
  );

  const [activeOrder, setActiveOrder] = useState<ActiveOrder>(INITIAL_ACTIVE_ORDER);
  const [orderHistory, setOrderHistory] = useState<OrderHistoryItem[]>(INITIAL_ORDER_HISTORY);

  const [toast, setToast] = useState<string | null>(null);
  const [infoModal, setInfoModal] = useState<{ title: string; body: string } | null>(null);
  const [showNotifModal, setShowNotifModal] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showTopUpModal, setShowTopUpModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { from: 'courier', text: 'Halo kak Dimas, saya sudah di dekat Gerbang Teknik FTUI ya.' },
  ]);
  const [chatInput, setChatInput] = useState('');

  const [editName, setEditName] = useState(user.name);
  const [editPhone, setEditPhone] = useState(user.phone);
  const [editFaculty, setEditFaculty] = useState(user.faculty);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const navigateTo = (next: ScreenId) => {
    if (next !== screen) {
      setPrevScreen(screen);
      setScreen(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (MAIN_TABS.includes(prevScreen as MainTabId)) {
      setScreen(prevScreen);
    } else {
      setScreen('beranda');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCartCount =
    atkCart.reduce((acc, i) => acc + i.quantity, 0) + printCart.length;

  const totalAtkSelectedCount = atkCart
    .filter((i) => i.selected)
    .reduce((acc, i) => acc + i.quantity, 0);

  const totalAtkSelectedSubtotal = atkCart
    .filter((i) => i.selected)
    .reduce((acc, i) => acc + i.unitPrice * i.quantity, 0);

  const handleAddProduct = (product: Product) => {
    setAtkCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id
            ? { ...i, quantity: i.quantity + 1, selected: true }
            : i
        );
      }
      return [
        ...prev,
        {
          id: `atk-${Date.now()}`,
          productId: product.id,
          name: product.name,
          subtitle: product.spec,
          unitPrice: product.price,
          quantity: 1,
          selected: true,
          iconType: product.iconType,
        },
      ];
    });
    showToast(`${product.name} ditambahkan ke keranjang`);
  };

  const handleAddPrintItem = (item: Omit<CartPrintItem, 'id' | 'selected'>) => {
    setPrintCart((prev) => [
      ...prev,
      {
        ...item,
        id: `print-${Date.now()}`,
        selected: true,
      },
    ]);
    showToast(`${item.fileName} masuk ke keranjang`);
    navigateTo('keranjang');
  };

  const handleCheckout = (total: number, method: string) => {
    const newId = `#KL-${Math.floor(8822 + Math.random() * 100)}`;
    setActiveOrder((prev) => ({
      ...prev,
      id: newId,
      title: 'Pesanan Gabungan ATK & Cetak Baru',
      shortSummary: `${atkCart.filter((i) => i.selected).length} ATK • ${
        printCart.filter((i) => i.selected).length
      } Dokumen`,
      destination: selectedLocation.label,
      etaMinutes: 25,
      currentStep: 1,
    }));

    setAtkCart((prev) => prev.filter((i) => !i.selected));
    setPrintCart((prev) => prev.filter((i) => !i.selected));

    showToast(`Pembayaran ${formatRupiah(total)} via ${method} berhasil!`);
    navigateTo('riwayat');
  };

  const handleReorder = (ord: OrderHistoryItem) => {
    setAtkCart((prev) => [
      ...prev,
      {
        id: `atk-reorder-${Date.now()}`,
        productId: ord.id,
        name: ord.title,
        subtitle: ord.items.map((i) => i.name).join(', '),
        unitPrice: ord.total,
        quantity: 1,
        selected: true,
        iconType: 'layers',
      },
    ]);
    showToast(`"${ord.title}" ditambahkan ke keranjang`);
    navigateTo('keranjang');
  };

  const activeMainTab: MainTabId = MAIN_TABS.includes(screen as MainTabId)
    ? (screen as MainTabId)
    : screen === 'keranjang'
    ? 'belanja'
    : 'cetak';

  const showBottomNav = MAIN_TABS.includes(screen as MainTabId) || screen === 'keranjang';

  return (
    <div className="min-h-screen bg-[#EEF2F6] flex justify-center">
      <div className="w-full max-w-[430px] min-h-screen bg-[#F7F8FB] shadow-[0_0_40px_rgba(15,23,42,0.08)] flex flex-col justify-between relative">
        <main className="flex-1">
          {screen === 'beranda' && (
            <BerandaPage
              user={user}
              activeOrder={activeOrder}
              cartCount={totalCartCount}
              promoClaimed={promoClaimed}
              onClaimPromo={() => {
                setPromoClaimed(true);
                showToast('Promo Diskon 30% + Free Ongkir berhasil diklaim!');
              }}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSearchSubmit={() => navigateTo('belanja')}
              onNavigate={navigateTo}
              onAddProduct={handleAddProduct}
              onOpenNotifications={() => setShowNotifModal(true)}
            />
          )}

          {screen === 'belanja' && (
            <BelanjaPage
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              cartCount={totalCartCount}
              cartAtkCount={totalAtkSelectedCount}
              cartAtkSubtotal={totalAtkSelectedSubtotal}
              onAddProduct={handleAddProduct}
              onNavigate={navigateTo}
            />
          )}

          {screen === 'cetak' && (
            <CetakKilatPage
              cartCount={totalCartCount}
              onNavigate={navigateTo}
              onAddPrintItem={handleAddPrintItem}
            />
          )}

          {screen === 'print' && (
            <PrintDokumenPage
              onBack={handleBack}
              onAddPrintItem={handleAddPrintItem}
              onShowHelp={(title, body) => setInfoModal({ title, body })}
            />
          )}

          {screen === 'fotokopi' && (
            <FotokopiPage
              onBack={handleBack}
              onAddPrintItem={handleAddPrintItem}
              onShowHelp={(title, body) => setInfoModal({ title, body })}
            />
          )}

          {screen === 'jilid' && (
            <JilidPage onBack={handleBack} onAddPrintItem={handleAddPrintItem} />
          )}

          {screen === 'laminating' && (
            <LaminatingPage
              onBack={handleBack}
              onAddPrintItem={handleAddPrintItem}
              onShowHelp={(title, body) => setInfoModal({ title, body })}
            />
          )}

          {screen === 'banner' && (
            <BannerPosterPage
              onBack={handleBack}
              onAddPrintItem={handleAddPrintItem}
              onShowHelp={(title, body) => setInfoModal({ title, body })}
            />
          )}

          {screen === 'keranjang' && (
            <KeranjangPage
              atkItems={atkCart}
              printItems={printCart}
              selectedLocation={selectedLocation}
              onSelectLocation={setSelectedLocation}
              onToggleAtk={(id) =>
                setAtkCart((prev) =>
                  prev.map((i) => (i.id === id ? { ...i, selected: !i.selected } : i))
                )
              }
              onToggleAllAtk={() => {
                const all = atkCart.every((i) => i.selected);
                setAtkCart((prev) => prev.map((i) => ({ ...i, selected: !all })));
              }}
              onUpdateAtkQty={(id, delta) =>
                setAtkCart((prev) =>
                  prev
                    .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
                    .filter((i) => i.quantity > 0)
                )
              }
              onTogglePrint={(id) =>
                setPrintCart((prev) =>
                  prev.map((i) => (i.id === id ? { ...i, selected: !i.selected } : i))
                )
              }
              onToggleAllPrint={() => {
                const all = printCart.every((i) => i.selected);
                setPrintCart((prev) => prev.map((i) => ({ ...i, selected: !all })));
              }}
              onToggleAll={() => {
                const all =
                  atkCart.every((i) => i.selected) && printCart.every((i) => i.selected);
                setAtkCart((prev) => prev.map((i) => ({ ...i, selected: !all })));
                setPrintCart((prev) => prev.map((i) => ({ ...i, selected: !all })));
              }}
              onDeleteSelected={() => {
                setAtkCart((prev) => prev.filter((i) => !i.selected));
                setPrintCart((prev) => prev.filter((i) => !i.selected));
                showToast('Item terpilih dihapus dari keranjang');
              }}
              onEditPrintItem={(item) => navigateTo(item.serviceType)}
              onCheckout={handleCheckout}
              onBack={handleBack}
              onNavigate={navigateTo}
            />
          )}

          {screen === 'riwayat' && (
            <TrackingPage
              activeOrder={activeOrder}
              orderHistory={orderHistory}
              cartCount={totalCartCount}
              onNavigate={navigateTo}
              onOpenChatCourier={() => setShowChatModal(true)}
              onCallCourier={() =>
                setInfoModal({
                  title: `Hubungi ${activeOrder.courierName}`,
                  body: `Kurir Kampus Kilat (${activeOrder.courierPlate}) sedang dalam perjalanan menuju ${activeOrder.destination}. Nomor darurat kurir: +62 813-8821-4400.`,
                })
              }
              onOpenInvoice={(ord) =>
                setInfoModal({
                  title: `Faktur Pembayaran — ${ord.title}`,
                  body: `${ord.date}\n\n${ord.items
                    .map((i) => `• ${i.name}: ${formatRupiah(i.price)}`)
                    .join('\n')}\n\nTotal Lunas: ${formatRupiah(ord.total)}`,
                })
              }
              onReorder={handleReorder}
            />
          )}

          {screen === 'profil' && (
            <ProfilPage
              user={user}
              location={selectedLocation}
              lastCompletedOrder={orderHistory[2] || orderHistory[0]}
              onNavigate={navigateTo}
              onEditProfile={() => {
                setEditName(user.name);
                setEditPhone(user.phone);
                setEditFaculty(user.faculty);
                setShowEditProfile(true);
              }}
              onRedeemKoin={() => {
                if (user.koinKelar < 500) {
                  showToast('Minimal 500 Koin Kelar untuk ditukar');
                  return;
                }
                setUser((u) => ({
                  ...u,
                  koinKelar: u.koinKelar - 500,
                  kelarPay: u.kelarPay + 10000,
                }));
                showToast('500 Koin Kelar ditukar menjadi saldo Rp10.000!');
              }}
              onTopUp={() => setShowTopUpModal(true)}
              onOpenNotifications={() => setShowNotifModal(true)}
              onShowInfo={(title, body) => setInfoModal({ title, body })}
              onLogout={() => {
                showToast('Sesi akun aman. Anda tetap berada di demo mahasiswa.');
              }}
            />
          )}
        </main>

        {showBottomNav && <BottomNav activeTab={activeMainTab} onSelectTab={navigateTo} />}

        {/* Toast Notification */}
        {toast && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[390px] pointer-events-none">
            <div className="rounded-2xl bg-[#0F172A] text-white px-4 py-3 shadow-xl flex items-center gap-2.5 text-[12.5px] font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="leading-snug">{toast}</span>
            </div>
          </div>
        )}

        {/* General Info / Help / Invoice Modal */}
        {infoModal && (
          <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4">
            <div className="w-full max-w-[380px] bg-white rounded-3xl p-5 shadow-2xl space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[16px] font-extrabold text-slate-900">{infoModal.title}</h3>
                <button
                  type="button"
                  onClick={() => setInfoModal(null)}
                  className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[12.5px] text-slate-600 leading-relaxed whitespace-pre-line">
                {infoModal.body}
              </p>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="w-full h-11 rounded-xl bg-[#F96302] text-white text-[13px] font-bold cursor-pointer"
              >
                Mengerti
              </button>
            </div>
          </div>
        )}

        {/* Notifications Modal */}
        {showNotifModal && (
          <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-end sm:items-center justify-center p-4">
            <div className="w-full max-w-[390px] bg-white rounded-3xl p-5 shadow-2xl space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-[16px] font-extrabold text-slate-900">Notifikasi Kampus</h3>
                <button
                  type="button"
                  onClick={() => setShowNotifModal(false)}
                  className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2.5 text-[12px]">
                <div className="p-3 rounded-xl bg-[#FFF6EE] border border-orange-200/70">
                  <div className="font-extrabold text-[#C2410C]">
                    Kurir Bang Rian menuju {activeOrder.destination}
                  </div>
                  <div className="text-slate-600 mt-0.5">
                    Estimasi tiba {activeOrder.etaMinutes} menit lagi ({activeOrder.etaClock}).
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#EFF6FF] border border-blue-100">
                  <div className="font-extrabold text-[#1D61E7]">Promo Skripsi Diskon 30%</div>
                  <div className="text-slate-600 mt-0.5">
                    Berlaku untuk cetak dokumen & bahan maket hingga 3 hari ke depan.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Edit Profile Modal */}
        {showEditProfile && (
          <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setUser((u) => ({
                  ...u,
                  name: editName.trim() || u.name,
                  firstName: (editName.trim() || u.name).split(' ')[0],
                  phone: editPhone.trim() || u.phone,
                  faculty: editFaculty.trim() || u.faculty,
                }));
                setShowEditProfile(false);
                showToast('Profil mahasiswa berhasil diperbarui');
              }}
              className="w-full max-w-[380px] bg-white rounded-3xl p-5 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[16px] font-extrabold text-slate-900">Ubah Profil Mahasiswa</h3>
                <button
                  type="button"
                  onClick={() => setShowEditProfile(false)}
                  className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600">Nama Lengkap</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600">Jurusan / Fakultas</label>
                <input
                  type="text"
                  value={editFaculty}
                  onChange={(e) => setEditFaculty(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600">Nomor WhatsApp</label>
                <input
                  type="text"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-[13px]"
                />
              </div>
              <button
                type="submit"
                className="w-full h-11 rounded-xl bg-[#1D61E7] text-white text-[13px] font-bold cursor-pointer"
              >
                Simpan Perubahan
              </button>
            </form>
          </div>
        )}

        {/* Top Up KelarPay Modal */}
        {showTopUpModal && (
          <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4">
            <div className="w-full max-w-[380px] bg-white rounded-3xl p-5 shadow-2xl space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-[16px] font-extrabold text-slate-900">Top Up KelarPay</h3>
                <button
                  type="button"
                  onClick={() => setShowTopUpModal(false)}
                  className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[12px] text-slate-500">
                Pilih nominal isi ulang instan via QRIS atau Virtual Account kampus:
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {[25000, 50000, 100000, 200000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setUser((u) => ({ ...u, kelarPay: u.kelarPay + amt }));
                      setShowTopUpModal(false);
                      showToast(`Saldo KelarPay bertambah ${formatRupiah(amt)}`);
                    }}
                    className="py-3 rounded-xl border border-blue-200 bg-[#EFF6FF] text-[#1D61E7] font-extrabold text-[13px] tabular-nums hover:bg-blue-100 cursor-pointer"
                  >
                    + {formatRupiah(amt)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Courier Chat Modal */}
        {showChatModal && (
          <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-end sm:items-center justify-center p-4">
            <div className="w-full max-w-[390px] bg-white rounded-3xl p-4 shadow-2xl space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div>
                  <h3 className="text-[15px] font-extrabold text-slate-900">
                    Chat {activeOrder.courierName}
                  </h3>
                  <p className="text-[11px] text-emerald-600 font-semibold">
                    Kurir Kampus Kilat • Online
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowChatModal(false)}
                  className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-56 overflow-y-auto space-y-2 py-1">
                {chatMessages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`max-w-[85%] px-3 py-2 rounded-2xl text-[12px] ${
                      m.from === 'user'
                        ? 'ml-auto bg-[#1D61E7] text-white'
                        : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!chatInput.trim()) return;
                  const txt = chatInput.trim();
                  setChatMessages((prev) => [...prev, { from: 'user', text: txt }]);
                  setChatInput('');
                  setTimeout(() => {
                    setChatMessages((prev) => [
                      ...prev,
                      { from: 'courier', text: 'Siap kak, segera merapat ke lokasi studio!' },
                    ]);
                  }, 600);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Tulis pesan ke kurir..."
                  className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-[12.5px] focus:outline-none focus:border-[#1D61E7]"
                />
                <button
                  type="submit"
                  className="w-10 h-10 rounded-xl bg-[#F96302] text-white flex items-center justify-center cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
