import {
  LayoutDashboard,
  Boxes,
  ShoppingCart,
  Truck,
  BarChart3,
  Users,
  Settings,
  UserCircle,
  Package,
  ClipboardList,
} from "lucide-react";

// Sidebar navigation. Modules tagged `soon` are reserved for later phases
// (Inventory, Purchase, Sales, Reports, Analytics) and are intentionally
// non-functional placeholders in this build.
export const SIDEBAR_NAV = [
  {
    section: "Overview",
    items: [
      { label: "Dashboard", to: "/app", icon: LayoutDashboard },
    ],
  },
  {
    section: "Operations",
    items: [
      { label: "Inventory", to: "/app", icon: Boxes, soon: true },
      { label: "Purchase", to: "/app", icon: ShoppingCart, soon: true },
      { label: "Sales", to: "/app", icon: Truck, soon: true },
    ],
  },
  {
    section: "Insights",
    items: [
      { label: "Reports", to: "/app", icon: ClipboardList, soon: true },
      { label: "Analytics", to: "/app", icon: BarChart3, soon: true },
    ],
  },
  {
    section: "Account",
    items: [
      { label: "Profile", to: "/app/profile", icon: UserCircle },
      { label: "Settings", to: "/app/settings", icon: Settings },
    ],
  },
];

export const DASHBOARD_STATS = [
  { label: "Active Shipments", value: "1,284", delta: "8.2%", trend: "up", icon: Truck },
  { label: "Warehouse Capacity", value: "76%", delta: "3.1%", trend: "up", icon: Package },
  { label: "Pending Orders", value: "342", delta: "1.4%", trend: "down", icon: ClipboardList },
  { label: "Retail Partners", value: "458", delta: "5.6%", trend: "up", icon: Users },
];

export const RECENT_ACTIVITY = [
  { id: "SHP-90412", partner: "FreshKart", status: "In Transit", city: "Pune", time: "2m ago" },
  { id: "SHP-90408", partner: "NovaGoods", status: "Delivered", city: "Mumbai", time: "18m ago" },
  { id: "SHP-90401", partner: "HomeLine", status: "Processing", city: "Delhi", time: "41m ago" },
  { id: "SHP-90397", partner: "UrbanMart", status: "In Transit", city: "Bengaluru", time: "1h ago" },
  { id: "SHP-90390", partner: "GreenLeaf", status: "Delivered", city: "Hyderabad", time: "2h ago" },
  { id: "SHP-90384", partner: "QuickServe", status: "Delayed", city: "Chennai", time: "3h ago" },
];

export const HUB_PERFORMANCE = [
  { hub: "North Hub", value: 92 },
  { hub: "West Hub", value: 78 },
  { hub: "South Hub", value: 85 },
  { hub: "East Hub", value: 64 },
  { hub: "Central Hub", value: 71 },
];
