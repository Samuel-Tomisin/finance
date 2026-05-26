"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  Truck,
  Store,
  Handshake,
  MessageCircle,
  HelpCircle,
  Sparkles,
  X,
  Menu,
} from "lucide-react";

// ─── Nav Items Config ────────────────────────────────────────────────────────

const navItems = [
  { label: "Overview",         icon: LayoutDashboard, href: "/overview" },
  { label: "Products",         icon: Package,         href: "/products" },
  { label: "Customer",         icon: Users,           href: "/customer" },
  { label: "Orders",           icon: ShoppingCart,    href: "/orders" },
  { label: "Shipment",         icon: Truck,           href: "/shipment" },
  { label: "Store Setting",    icon: Store,           href: "/store-setting" },
  { label: "Platform Partner", icon: Handshake,       href: "/platform-partner" },
  { label: "Feedback",         icon: MessageCircle,   href: "/feedback" },
  { label: "Help & Support",   icon: HelpCircle,      href: "/help-support" },
];

// ─── Sidebar Content (shared between desktop + mobile drawer) ───────────────

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-white">
      {/* ── Logo ── */}
      <div className="flex items-center justify-between px-5 pt-6 pb-8">
        <div className="flex items-center gap-2.5">
          {/* Half-circle logo mark */}
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 rounded-full border-[3px] border-gray-900" />
            <div
              className="absolute inset-0 rounded-full bg-gray-900"
              style={{ clipPath: "inset(0 50% 0 0)" }}
            />
          </div>
          <span className="text-[1.15rem] font-semibold tracking-tight text-gray-900">
            Salleist
          </span>
        </div>

        {/* Close button — only shown inside mobile drawer */}
        {onClose && (
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors lg:hidden"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ label, icon: Icon, href }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                transition-all duration-150 group
                ${
                  isActive
                    ? "bg-gray-900 text-white shadow-sm"
                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"
                }
              `}
            >
              <Icon
                size={18}
                strokeWidth={isActive ? 2 : 1.75}
                className={`
                  flex-shrink-0 transition-transform duration-150
                  ${isActive ? "text-white" : "text-gray-400 group-hover:text-gray-700"}
                `}
              />
              <span className="leading-none">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* ── Upgrade Pro Card ── */}
      <div className="p-4 mt-4">
        <div className="bg-gray-900 rounded-2xl p-4 flex flex-col gap-3">
          {/* Icon badge */}
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
            <Sparkles size={18} className="text-white" strokeWidth={1.75} />
          </div>

          {/* Text */}
          <div>
            <p className="text-white text-sm font-semibold leading-snug">
              Upgrade Pro
            </p>
            <p className="text-gray-400 text-xs leading-relaxed mt-0.5">
              Discover new features to detailed report and analysis
            </p>
          </div>

          {/* Button */}
          <button className="w-full bg-white text-gray-900 text-xs font-semibold py-2.5 rounded-xl hover:bg-gray-100 
          active:bg-gray-200 transition-colors cursor-pointer duration-150">
            Upgrade Now
          </button>
        </div>
      </div>

      {/* bottom breathing room */}
      <div className="h-4" />
    </div>
  );
}

// ─── Main Sidebar Export ─────────────────────────────────────────────────────

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* ── Mobile hamburger trigger (shown in topbar area on small screens) ── */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 p-2 rounded-xl bg-white shadow-sm border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* ── Mobile overlay backdrop ── */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── Mobile drawer ── */}
      <aside
        className={`
          lg:hidden fixed top-0 left-0 z-50 h-full w-64
          transform transition-transform duration-300 ease-in-out
          shadow-2xl border-r border-gray-100
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <SidebarContent onClose={() => setMobileOpen(false)} />
      </aside>

      {/* ── Desktop sidebar (always visible) ── */}
      <aside className="hidden lg:flex flex-col w-[220px] xl:w-[240px] flex-shrink-0 h-screen sticky top-0 border-r border-gray-100">
        <SidebarContent />
      </aside>
    </>
  );
}