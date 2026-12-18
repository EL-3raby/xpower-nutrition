import { Timestamp } from 'firebase/firestore';

export interface BundleVariantOption {
  productId: string;
  name: string;
  flavorLabel: string;
  image?: string;
  price: number;
  stock: number;
}

export interface BundleItem {
  productId: string;
  name: string;
  image?: string;
  price: number;
  oldPrice?: number;
  quantity: number;
  availableFlavors?: string[];
  selectedFlavor?: string;
  flavorOptions?: BundleVariantOption[];
  stock?: number;
}

export interface Product {
  id?: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  price: number;
  oldPrice?: number;
  discountEndDate?: string | Timestamp | Date;
  images: string[];
  weight?: string;
  servings?: number;
  flavors?: string[];
  stock: number;
  salesCount?: number;
  avgRating?: number | null;
  reviewCount?: number;
  isActive: boolean;
  isFreeShipping?: boolean;
  freeShippingEndDate?: string | Timestamp | Date;
  createdAt: Timestamp | Date;
  isBundle?: boolean;
  bundleItems?: BundleItem[];
  usage?: string;
  order?: number;                     // ترتيب أولوية الظهور في المتجر (1 = يظهر أولاً)
}

export interface Review {
  id?: string;
  productId: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: Timestamp | Date;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  flavor?: string;
  isBundle?: boolean;
  bundleItems?: {
    productId: string;
    name: string;
    quantity: number;
    selectedFlavor?: string;
  }[];
}

export interface Order {
  id?: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  items: OrderItem[];
  subtotal?: number;                  // إجمالي سعر المنتجات قبل الخصم والشحن
  shippingCost?: number;              // مصاريف الشحن وقت الطلب (0 إذا كان مجاني)
  totalPrice: number;
  paymentMethod: 'cod' | 'vodafone_cash' | 'instapay';
  vodafoneCashNumber?: string;        // دفع فودافون كاش كامل
  instapayHandle?: string;            // دفع انستاباي كامل
  depositPaymentMethod?: 'vodafone_cash' | 'instapay';  // طريقة دفع الديبوزيت (فقط لو cod)
  depositSenderInfo?: string;         // رقم/يوزرنيم اللي حول منه الديبوزيت
  depositAmount?: number;             // = shippingCost وقت الطلب بالظبط
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  isReadByAdmin: boolean;
  createdAt: Timestamp | Date;
  deliveredAt?: Timestamp | Date;
  paymentProofUrl?: string;           // مشتركة بين الحالات التلاتة اللي محتاجة إثبات
  paymentProofCleanedAt?: Timestamp | Date; // تاريخ تنظيف وحذف سكرين شوت الإيصال بعد 14 يوم
  paymentStatus?: 'pending_review' | 'confirmed' | 'rejected';
  couponCode?: string;
  discountAmount?: number;
  stockRestored?: boolean;
  trafficSource?: string;             // e.g. 'facebook' | 'tiktok' | 'instagram' | 'google' | 'direct'
  utmCampaign?: string;               // e.g. 'summer_sale_2026'
}

export interface Admin {
  uid: string;
  email: string;
  displayName: string;
}

export interface Category {
  id?: string;
  name: string;
  slug: string;
  order: number;
  isActive: boolean;
}

export interface Coupon {
  id?: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue?: number;
  isActive: boolean;
  expiryDate?: Timestamp | Date;
  isAffiliateCode?: boolean;
  affiliateName?: string;
  affiliateContact?: string;
  commissionType?: 'percentage' | 'fixed_per_order';
  commissionValue?: number;
  paidAmount?: number;
  lastPaidAt?: Timestamp | Date;
}

export interface FlashSaleItem {
  id?: string;
  productId: string;
  endDateTime?: Timestamp | Date | string;
  badgeText?: string;
}

export interface SiteConfig {
  heroBanner: {
    imageUrl: string;
    mobileImageUrl?: string;
    title: string;
    subtitle: string;
    ctaText: string;
    ctaLink: string;
  };
  promoBanner: {
    isActive: boolean;
    text: string;
    expiryDate?: Timestamp | Date;
  };
  contactInfo: {
    phone: string;
    whatsapp: string;
    email: string;
  };
  socialLinks: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
  };
  trustBadges?: string[];
  freeShipping?: {
    isEnabled: boolean;
    thresholdAmount: number;
    depositAmountWhenFree?: number;
    codDepositAmount?: number;
    codDepositEnabled?: boolean; // تفعيل أو إلغاء إلزامية الديبوزيت لطلبات الدفع عند الاستلام
  };
  codDepositEnabled?: boolean; // اختصار مباشر على مستوى الإعدادات الرئيسية
  flashSale?: {
    isActive: boolean;
    productId?: string;
    endDateTime?: Timestamp | Date;
    items?: FlashSaleItem[];
  };
  bestSellers?: {
    isActive: boolean;
    productIds?: string[];
  };
  featuredProducts?: {
    isActive?: boolean;
    productIds?: string[];
  };
  bundlesSection?: {
    isActive?: boolean;
    title?: string;
    subtitle?: string;
    productIds?: string[];
  };
  socialProof?: {
    isActive: boolean;
    images: string[];
  };
  authenticityCheck?: {
    isActive: boolean;
  };
  paymentReceivingInfo?: {
    vodafoneCashNumber: string;
    instapayHandle: string;
    instapayPaymentLink?: string;
    vodafoneCashPaymentLink?: string;
  };
  paymentMethodsEnabled?: {
    cod: boolean;
    vodafoneCash: boolean;
    instapay: boolean;
  };
  maintenanceMode?: {
    isActive: boolean;
    title?: string;
    message?: string;
    estimatedEndTime?: string;
  };
  seoMetadata?: {
    title?: string;
    description?: string;
    ogImageUrl?: string;
    productsTitle?: string;
    productsDescription?: string;
  };
  bulkDiscount?: {
    isActive: boolean;
    type: 'percentage' | 'fixed';
    value: number;
    scope: 'all' | string;
    theme?: 'white' | 'gold' | 'cyan' | 'purple' | 'crimson';
    endDate?: string | null;
    appliedAt?: string;
    itemsCount?: number;
    marqueeMessages?: string[];
  };
}

export interface ShippingRate {
  id?: string;
  cityName: string;
  rate: number;
  isActive: boolean;
}

export interface ActivityLog {
  id?: string;
  adminEmail: string;
  action: string;
  targetId: string;
  timestamp: Timestamp | Date;
}

export interface PromoPopup {
  isActive: boolean;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
  endDateTime: Timestamp | Date;
  showCountdown: boolean;
}

export interface AbandonedCheckout {
  phone: string;
  customerName?: string;
  items: { productId: string; name: string; price: number; quantity: number }[];
  totalPrice: number;
  lastUpdatedAt: Timestamp | Date;
  isContacted: boolean;
  isConverted: boolean;
}

export interface AuthenticityCode {
  code: string;
  productName?: string;
  isUsed: boolean;
  usedAt?: Timestamp | Date;
  createdAt: Timestamp | Date;
}

export interface DailyStats {
  id?: string;
  date: string; // 'YYYY-MM-DD'
  visitors: number;
  pageViews: number;
  mobileCount: number;
  desktopCount: number;
  sources?: Record<string, number>;
  topPages?: Record<string, number>;
  updatedAt?: Timestamp | Date;
}

export type SecurityThreatType = 
  | 'honeypot' 
  | 'injection_attempt' 
  | 'login_failure' 
  | 'rate_limit' 
  | 'price_tamper' 
  | 'probe';

export type SecurityThreatSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface SecurityLog {
  id?: string;
  type: SecurityThreatType;
  severity: SecurityThreatSeverity;
  path: string;
  details: string;
  payload?: string;
  userAgent?: string;
  timestamp: Timestamp | Date;
  isResolved: boolean;
  ip?: string;
  country?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  isp?: string;
  deviceInfo?: {
    os?: string;
    browser?: string;
    deviceType?: 'desktop' | 'mobile' | 'tablet' | 'bot';
  };
}

export interface BannedIP {
  id?: string;
  ip: string;
  reason?: string;
  bannedAt: Timestamp | Date;
  bannedBy?: string;
  threatType?: string;
  country?: string;
  city?: string;
}

export interface SecurityAuditFinding {
  id: string;
  title: string;
  description: string;
  status: 'pass' | 'warning' | 'alert';
  recommendation?: string;
}

export interface SecurityAuditResult {
  score: number; // 0 - 100
  status: 'secure' | 'warning' | 'danger';
  scannedAt: Date;
  totalChecks: number;
  passedChecks: number;
  findings: SecurityAuditFinding[];
}
