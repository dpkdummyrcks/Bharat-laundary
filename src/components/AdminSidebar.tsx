"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bike,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  PlusCircle,
  ReceiptText,
  Settings,
  Shirt,
  Tags,
  WashingMachine,
  X,
} from "lucide-react";
import { logout } from "@/lib/auth-actions";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
  { href: "/admin/orders/new", label: "New order", icon: PlusCircle },
  { href: "/admin/tags", label: "Cloth tags", icon: Tags },
  { href: "/admin/invoices", label: "Invoices", icon: ReceiptText },
  { href: "/admin/catalog", label: "Catalog", icon: Shirt },
  { href: "/admin/riders", label: "Riders", icon: Bike },
];

const COLLAPSE_KEY = "bl-admin-sidebar-collapsed";

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  if (href === "/admin/orders") return pathname === "/admin/orders";
  return pathname.startsWith(href);
}

function NavLink({
  href,
  label,
  icon: Icon,
  active,
  collapsed,
  onNavigate,
}: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  active: boolean;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      title={collapsed ? label : undefined}
      onClick={onNavigate}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
        active
          ? "bg-primary text-primary-foreground shadow-[var(--shadow-soft)]"
          : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
      } ${collapsed ? "justify-center px-2" : ""}`}
    >
      <Icon className="h-5 w-5 shrink-0" />
      {!collapsed && <span className="truncate">{label}</span>}
    </Link>
  );
}

export function AdminSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "1");
  }, []);

  function toggleCollapsed() {
    setCollapsed((prev) => {
      localStorage.setItem(COLLAPSE_KEY, prev ? "0" : "1");
      return !prev;
    });
  }

  const footer = (
    <div className="border-t border-border p-3">
      <NavLink
        href="/admin/settings"
        label="Settings"
        icon={Settings}
        active={pathname.startsWith("/admin/settings")}
        collapsed={collapsed}
        onNavigate={() => setMobileOpen(false)}
      />
      <form action={logout}>
        <button
          title={collapsed ? "Log out" : undefined}
          className={`mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 ${
            collapsed ? "justify-center px-2" : ""
          }`}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!collapsed && <span>Log out</span>}
        </button>
      </form>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="no-print sticky top-0 z-40 flex items-center justify-between border-b border-border bg-card/90 px-4 py-3 backdrop-blur lg:hidden">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <WashingMachine className="h-4 w-4" />
          </span>
          <span className="font-display text-base font-semibold">
            Bharat<span className="text-primary">Laundry</span>
          </span>
        </Link>
        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          className="rounded-lg p-2 text-foreground hover:bg-secondary/60"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="no-print border-b border-border bg-card lg:hidden">
          <nav className="grid gap-1 p-3">
            {nav.map((n) => (
              <NavLink
                key={n.href}
                {...n}
                active={isActive(pathname, n.href)}
                collapsed={false}
                onNavigate={() => setMobileOpen(false)}
              />
            ))}
          </nav>
          {footer}
        </div>
      )}

      {/* Desktop sidebar */}
      <aside
        className={`no-print sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border bg-card transition-[width] duration-200 lg:flex ${
          collapsed ? "w-[72px]" : "w-64"
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center border-b border-border px-3 py-4 ${
            collapsed ? "flex-col gap-3" : "justify-between"
          }`}
        >
          <Link href="/" title="Back to site" className="flex items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <WashingMachine className="h-5 w-5" />
            </span>
            {!collapsed && (
              <span className="font-display text-base font-semibold tracking-tight">
                Bharat<span className="text-primary">Laundry</span>
              </span>
            )}
          </Link>
          <button
            onClick={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-5 w-5" />
            ) : (
              <PanelLeftClose className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {!collapsed && (
            <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              Operations
            </p>
          )}
          {nav.map((n) => (
            <NavLink
              key={n.href}
              {...n}
              active={isActive(pathname, n.href)}
              collapsed={collapsed}
            />
          ))}
        </nav>

        {/* Footer */}
        {footer}
      </aside>
    </>
  );
}
