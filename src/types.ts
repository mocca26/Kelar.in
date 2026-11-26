export type ScreenId =
  | 'beranda'
  | 'belanja'
  | 'cetak'
  | 'riwayat'
  | 'profil'
  | 'print'
  | 'fotokopi'
  | 'jilid'
  | 'laminating'
  | 'banner'
  | 'keranjang';

export type MainTabId = 'beranda' | 'belanja' | 'cetak' | 'riwayat' | 'profil';

export interface Product {
  id: string;
  name: string;
  shortName?: string;
  category: 'ATK Harian' | 'Bahan Maket & Seni';
  tag: string;
  badge?: string;
  spec: string;
  price: number;
  priceUnit?: string;
  rating: number;
  reviews: number;
  imageKey: string;
  isPopular?: boolean;
  isAffordable?: boolean;
  instantStock?: boolean;
  iconType: 'scissors' | 'layers' | 'brush' | 'ruler' | 'tape' | 'pen' | 'paper';
}

export interface CartAtkItem {
  id: string;
  productId: string;
  name: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  selected: boolean;
  iconType: Product['iconType'];
}

export interface CartPrintItem {
  id: string;
  serviceType: 'print' | 'fotokopi' | 'jilid' | 'laminating' | 'banner';
  fileName: string;
  specs: string[];
  pagesSummary: string;
  price: number;
  selected: boolean;
}

export interface DeliveryLocation {
  id: string;
  label: string;
  title: string;
  detail: string;
  isPrimary?: boolean;
}

export interface OrderHistoryItem {
  id: string;
  title: string;
  date: string;
  status: 'Selesai';
  total: number;
  items: { name: string; price: number }[];
  compact?: boolean;
  iconType: 'compass' | 'book' | 'printer';
}

export interface ActiveOrder {
  id: string;
  title: string;
  shortSummary: string;
  tags: string[];
  etaMinutes: number;
  etaClock: string;
  destination: string;
  courierName: string;
  courierRating: number;
  courierPlate: string;
  currentStep: number; // 1..5
  steps: {
    title: string;
    desc: string;
    time: string;
  }[];
}

export interface UserProfile {
  name: string;
  firstName: string;
  faculty: string;
  semester: string;
  nim: string;
  campus: string;
  phone: string;
  email: string;
  kelarPay: number;
  koinKelar: number;
  savedShipping: number;
}
