// ============================================================
// GLAMGO — Core domain types
// ============================================================

export type Locale = "en" | "he";

export type UserRole = "customer" | "provider" | "admin";

export type ServiceCategory =
  | "hair"
  | "nails"
  | "makeup"
  | "brows"
  | "lashes"
  | "massage"
  | "bridal";

export interface AppUser {
  id: string;
  role: UserRole;
  fullName: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  createdAt: number;
  favoriteProviderIds: string[];
  beautyPoints: number;
  referralCode: string;
  status: "active" | "suspended";
}

export interface Address {
  id: string;
  label: string; // "Home", "Work", ...
  fullAddress: string;
  city: string;
  lat: number;
  lng: number;
  notes?: string;
  isDefault?: boolean;
}

export interface ServiceOffering {
  id: string;
  category: ServiceCategory;
  name: string;
  durationMinutes: number;
  price: number;
  description?: string;
}

export interface WorkingHours {
  day: "sun" | "mon" | "tue" | "wed" | "thu" | "fri" | "sat";
  isOpen: boolean;
  start: string; // "09:00"
  end: string; // "20:00"
}

export interface Review {
  id: string;
  providerId: string;
  customerId: string;
  customerName: string;
  customerAvatarUrl?: string;
  rating: number; // 1-5
  comment: string;
  photoUrls?: string[];
  createdAt: number;
  bookingId: string;
}

export interface RatingBreakdown {
  average: number;
  total: number;
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
}

export interface Provider {
  id: string;
  fullName: string;
  headline: string;
  avatarUrl: string;
  coverUrl: string;
  galleryUrls: string[];
  about: string;
  languages: string[];
  experienceYears: number;
  certificates: { name: string; issuer: string; year: number }[];
  categories: ServiceCategory[];
  services: ServiceOffering[];
  workingHours: WorkingHours[];
  city: string;
  lat: number;
  lng: number;
  gender: "male" | "female" | "other";
  isAvailableNow: boolean;
  distanceKm?: number;
  etaMinutes?: number;
  rating: RatingBreakdown;
  reviewsCount: number;
  status: "pending" | "approved" | "rejected" | "suspended";
  createdAt: number;
  verified: boolean;
  startingPrice: number;
}

export type BookingStatus =
  | "pending"
  | "accepted"
  | "on_the_way"
  | "arrived"
  | "completed"
  | "cancelled"
  | "rejected";

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  customerAvatarUrl?: string;
  providerId: string;
  providerName: string;
  providerAvatarUrl?: string;
  service: ServiceOffering;
  date: string; // ISO date
  time: string; // "14:30"
  address: Address;
  notes?: string;
  promoCode?: string;
  subtotal: number;
  discount: number;
  total: number;
  status: BookingStatus;
  createdAt: number;
  updatedAt: number;
  paymentMethod: "card" | "apple_pay" | "google_pay" | "wallet";
  review?: Review;
}

export interface Coupon {
  id: string;
  code: string;
  type: "percent" | "fixed";
  value: number;
  minSpend?: number;
  expiresAt: number;
  usageLimit: number;
  usedCount: number;
  active: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  type:
    | "booking_accepted"
    | "booking_rejected"
    | "booking_status"
    | "payment_success"
    | "new_booking"
    | "review_received"
    | "system";
  title: string;
  body: string;
  createdAt: number;
  read: boolean;
  bookingId?: string;
}

export interface WalletTransaction {
  id: string;
  userId: string;
  type: "credit" | "debit";
  amount: number;
  reason: string;
  createdAt: number;
}

export interface PaymentMethodCard {
  id: string;
  brand: "visa" | "mastercard" | "amex";
  last4: string;
  expiry: string;
  isDefault: boolean;
}

export interface AdminAnalytics {
  totalUsers: number;
  totalProviders: number;
  totalBookings: number;
  totalRevenue: number;
  revenueThisMonth: number;
  revenueLastMonth: number;
  pendingProviders: number;
  activeBookingsToday: number;
  bookingsByCategory: Record<ServiceCategory, number>;
  revenueByMonth: { month: string; revenue: number }[];
}
