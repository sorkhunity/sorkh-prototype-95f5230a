import OrganizationServices from "./OrganizationServices";
import React, { useState } from 'react';
import { 
  Menu, X, User as UserIcon, Shield, Sparkles, 
  Terminal, Layers, CreditCard, HelpCircle, LogIn, ArrowRight, CheckCircle2 
} from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  user: any;
  onOpenAuth: (isOwnerGate?: boolean) => void;
  onOpenProfile: () => void;
  onOpenAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, setCurrentTab, user = {}, onOpenAuth, onOpenProfile, onOpenAdmin }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'landing', label: 'صفحه اصلی' },
    { id: 'dashboard', label: 'داشبورد پروژه' },
    { id: 'pricing', label: 'تعرفه‌ها' },
    { id: 'support', label: 'پشتیبانی و راهنما' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#C92A2A] text-white shadow-md transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        
        {/* Brand Logo & Name */}
        <div 
          className="flex cursor-pointer items-center gap-3 transition hover:opacity-90"
          onClick={() => setCurrentTab?.('landing')}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1A1A] text-white shadow-inner">
            <Terminal className="h-6 w-6 text-[#FF8787]" />
          </div>
          <div>
            <span className="text-lg font-black tracking-tight text-white">دستیار سرخ</span>
            <span className="block text-[10px] text-[#FF8787] font-medium">هوش مصنوعی مدیریت پروژه</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab?.(item.id)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  isActive 
                    ? 'bg-[#1A1A1A] text-white shadow-sm' 
                    : 'text-white/90 hover:bg-[#FF8787]/20 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Admin Panel button - always visible */}
          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#1A1A1A]/80 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1A1A1A]"
            title="پنل مدیریت"
          >
            <Shield className="h-4 w-4 text-[#FF8787]" />
            <span>پنل مدیریت</span>
          </button>

          {user ? (
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/20"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1A1A1A] text-white font-bold">
                {user.name ? user.name[0] : <UserIcon className="h-3.5 w-3.5" />}
              </div>
              <span className="max-w-[120px] truncate">{user.name || user.email}</span>
            </button>
          ) : (
            <button
              onClick={() => onOpenAuth?.(false)}
              className="flex items-center gap-2 rounded-lg bg-[#1A1A1A] px-4 py-2 text-xs font-bold text-white shadow hover:bg-black transition"
            >
              <LogIn className="h-4 w-4 text-[#FF8787]" />
              <span>ورود / ثبت‌نام</span>
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="منو"
            className="rounded-lg p-2 text-white hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-[#FF8787]/30 bg-[#C92A2A] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab?.(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`rounded-lg px-4 py-2.5 text-start text-sm font-medium transition ${
                  currentTab === item.id ? 'bg-[#1A1A1A] text-white' : 'text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="my-2 border-t border-white/20 pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenAdmin?.();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 rounded-lg bg-[#1A1A1A] px-4 py-2.5 text-xs font-semibold text-white"
              >
                <Shield className="h-4 w-4 text-[#1A1A1A]" />
                <span>پنل مدیریت</span>
              </button>

              {user ? (
                <button
                  onClick={() => {
                    onOpenProfile?.();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2.5 text-xs font-medium text-white"
                >
                  <UserIcon className="h-4 w-4" />
                  <span>پروفایل من ({user.name || user.email})</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    onOpenAuth?.(false);
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-lg bg-[#1A1A1A] px-4 py-2.5 text-xs font-bold text-white shadow"
                >
                  <LogIn className="h-4 w-4 text-[#1A1A1A]" />
                  <span>ورود / ثبت‌نام</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    <OrganizationServices business={"مدیریت پروژه های سامانه رشد خوش نظر"} />
</header>
  );
};
