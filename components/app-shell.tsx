"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard,
  Users,
  GitBranch,
  ClipboardCheck,
  LineChart,
  CreditCard,
  Router,
  FileText,
  Settings,
  LogOut,
  Search,
  Bell,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

const mainNavLinks = [
  { href: "/", label: "Vue d'ensemble", icon: LayoutDashboard },
  { href: "/accounts", label: "Comptes", icon: Users },
  { href: "/pipeline", label: "Pipeline", icon: GitBranch },
  { href: "/validation", label: "Validation", icon: ClipboardCheck },
  { href: "/metrics", label: "Métriques", icon: LineChart },
  { href: "/costs", label: "Coûts", icon: CreditCard },
  { href: "/proxies", label: "Proxies", icon: Router },
  { href: "/logs", label: "Logs", icon: FileText },
];

const footerNavLinks = [
  { href: "/settings", label: "Paramètres", icon: Settings },
  { href: "/logout", label: "Déconnexion", icon: LogOut },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  const NavItem = ({ href, label, icon: Icon }: { href: string; label: string; icon: any }) => {
    const isActive = pathname === href;
    return (
      <li>
        <Link
          href={href}
          onClick={handleLinkClick}
          className={cn(
            "flex items-center gap-4 py-3 px-6 transition-all duration-200 border-l-4",
            isActive
              ? "bg-secondary-container/10 text-secondary-fixed border-secondary-fixed opacity-100"
              : "text-on-primary-container hover:text-white hover:bg-white/5 border-transparent opacity-80"
          )}
        >
          <Icon className={cn("w-5 h-5", isActive ? "text-secondary-fixed" : "text-inherit")} />
          <span className="text-[14px] font-medium tracking-wide">{label}</span>
        </Link>
      </li>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-primary-container border-r border-white/5 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col flex-1 overflow-y-auto">
          {/* Header */}
          <div className="p-6 border-b border-white/5 mb-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-primary-container font-semibold text-lg flex-shrink-0">
              JL
            </div>
            <div>
              <h1 className="font-display font-bold text-white text-xl">JVN Lab</h1>
              <p className="text-xs text-on-primary-container mt-0.5 tracking-wide uppercase">Automation Hub</p>
            </div>
            {/* Close button for mobile */}
            <button 
              className="ml-auto text-on-primary-container hover:text-white lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Navigation */}
          <ul className="flex flex-col gap-1 py-2">
            {mainNavLinks.map((link) => (
              <NavItem key={link.href} {...link} />
            ))}
          </ul>
        </div>

        {/* Footer Navigation */}
        <div className="border-t border-white/5 py-4">
          <ul className="flex flex-col gap-1">
            {footerNavLinks.map((link) => (
              <NavItem key={link.href} {...link} />
            ))}
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Top App Bar */}
        <header className="sticky top-0 w-full flex justify-between items-center h-16 px-4 lg:px-6 bg-surface-container-lowest border-b border-outline-variant/30 shadow-sm z-10 flex-shrink-0">
          <div className="flex items-center gap-4 w-full md:w-1/3">
            {/* Mobile menu toggle */}
            <button 
              className="lg:hidden text-on-surface-variant hover:text-primary transition-colors p-2 -ml-2"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            
            {/* Search */}
            <div className="relative w-full max-w-sm hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-surface-container-low border border-transparent hover:border-outline-variant/50 rounded-md pl-10 pr-4 py-2 text-sm text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20 transition-all placeholder:text-on-surface-variant/70"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-4">
            <button className="md:hidden w-9 h-9 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors hidden sm:flex">
              <Settings className="w-5 h-5" />
            </button>
            
            <div className="h-6 w-[1px] bg-outline-variant/50 mx-1 hidden sm:block" />
            
            <button className="flex items-center gap-3 group sm:px-2 py-1 rounded-md hover:bg-surface-variant/50 transition-colors">
              <Image 
                src="https://picsum.photos/seed/admin/100/100" 
                alt="Profile" 
                width={32}
                height={32}
                className="w-8 h-8 rounded-full border border-outline-variant/30 object-cover" 
                unoptimized
              />
              <span className="text-sm font-medium text-on-surface-variant group-hover:text-primary transition-colors hidden sm:block">Admin</span>
            </button>
          </div>
        </header>

        {/* Scrollable Canvas */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background p-4 lg:p-8 relative">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
