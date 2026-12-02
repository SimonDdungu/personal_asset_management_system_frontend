import {
  LayoutDashboard,
  Boxes,
  Building2,
  Wallet,
  FileText,
  Settings,
  HandIcon,
  HandCoins,
  BellRing,
} from "lucide-react";

export const physicalAssetMenu = [
  { name: "Analytics", href: "/assets/physical" },
  { name: "Collectibles & Valuables", href: "/assets/physical/collectibles" },
  { name: "Electronics", href: "/assets/physical/electronics" },
  { name: "Furniture", href: "/assets/physical/furniture" },
  { name: "Land", href: "/assets/physical/land" },
  { name: "Machinery & Equipment", href: "/assets/physical/machinery" },
  { name: "Real Estate", href: "/assets/physical/real-estate" },
  { name: "Vehicles", href: "/assets/physical/vehicles" },
];

export const financialAssetMenu = [
  { name: "Analytics", href: "/assets/financial" },
  { name: "Bank Accounts", href: "/assets/financial/bank-accounts" },
  { name: "Cash", href: "/assets/financial/cash" },
  { name: "Insurance Policies", href: "/assets/financial/insurance" },
  { name: "Investments", href: "/assets/financial/investments" },
  { name: "Loans", href: "/assets/financial/loans" },
  { name: "Retirement Funds", href: "/assets/financial/retirement" },
  { name: "Savings", href: "/assets/financial/savings" },
  { name: "Stocks", href: "/assets/financial/stocks" },
];

export const sidebarItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Physical Assets", icon: Building2, children: physicalAssetMenu },
  { name: "Financial Assets", icon: Wallet, children: financialAssetMenu },
  { name: "Liabilities", href: "/liabilities", icon: HandCoins },
  { name: "Valuation History", href: "/assets/valuation-history", icon: FileText },
  { name: "Notifications", href: "/notifications", icon: BellRing },
  { name: "Settings", href: "/settings", icon: Settings },
];