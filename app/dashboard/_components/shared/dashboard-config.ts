import {
  CalendarCheck, CalendarClock, CreditCard, LayoutDashboard, Package, ReceiptText,
  Tags, UserCog, UserRound, Users, type LucideIcon,
} from "lucide-react";

export type DashboardRole = "customer" | "manager" | "admin";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const toRole = (value?: string | null): DashboardRole =>
  value === "manager" || value === "admin" ? value : "customer";

const item = (label: string, href: string, icon: LucideIcon): NavItem => ({
  label, href: `/dashboard/${href}`, icon,
});

// Routes follow the assignment document
export const dashboardNavigation: Record<DashboardRole, NavItem[]> = {
  customer: [
    item("Dashboard Overview", "customer", LayoutDashboard),
    item("Explore Packages", "customer/packages", Package),
    item("My Bookings", "customer/bookings", CalendarCheck),
    item("Payment History", "customer/payments", CreditCard),
    item("Profile", "customer/profile", UserRound),
  ],
  manager: [
    item("Dashboard Overview", "manager", LayoutDashboard),
    item("Catering Packages", "manager/packages", Package),
    item("Booking Requests", "manager/bookings", CalendarCheck),
    item("Confirmed Events", "manager/events", CalendarClock),
    item("Payments & Revenue", "manager/payments", CreditCard),
    item("Profile", "manager/profile", UserRound),
  ],
  admin: [
    item("Dashboard Overview", "admin", LayoutDashboard),
    item("Catering Managers", "admin/managers", UserCog),
    item("Customers", "admin/customers", Users),
    item("Catering Packages", "admin/packages", Package),
    item("Categories", "admin/categories", Tags),
    item("All Bookings", "admin/bookings", CalendarCheck),
    item("Transactions", "admin/transactions", ReceiptText),
    item("Profile", "admin/profile", UserRound),
  ],
};