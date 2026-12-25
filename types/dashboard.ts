import type { CateringPackage } from "./package";

export type Booking = {
  _id: string; packageId: string; packageName: string; businessName?: string;
  managerEmail: string; customerName: string; customerEmail: string; phone: string;
  eventType?: string; eventDate: string; venue: string; note?: string; guests: number;
  pricePerPerson?: number; menuItems?: CateringPackage["menuItems"]; totalPrice: number;
  status: "pending" | "confirmed" | "preparation" | "in_progress" | "completed" | "rejected" | "cancelled";
  paymentStatus?: "unpaid" | "pending" | "paid" | "failed" | "refunded";
  issue?: string; reviewed?: boolean; createdAt: string;
};

export type Payment = {
  _id: string; bookingId: string; customerName?: string; customerId: string; managerId: string;
  packageName?: string; amount: number; paymentMethod: string; transactionId?: string;
  status: string; paidAt?: string; createdAt: string;
};

export type AccountUser = {
  _id: string; name: string; email: string; image?: string; phone?: string; address?: string;
  userRole?: string; active?: boolean; createdAt: string;
};

type Count = { _id: string; value: number };
export type Stats = {
  status: Count[]; popular: Count[]; perManager: Count[]; monthly: Count[];
  awaiting: { count: number; amount: number }[]; recent: Booking[];
  revenue: number; transactions: number;
  packages?: number; customers?: number; managers?: number;
};