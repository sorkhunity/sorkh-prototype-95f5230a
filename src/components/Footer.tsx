import React from 'react';
import { Terminal, Shield, Heart, HelpCircle, Mail, Phone } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab }) => {
  return (
    <footer className="border-t border-[#1A1A1A]/10 bg-[#1A1A1A] text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C92A2A] text-white">
                <Terminal className="h-5 w-5 text-[#FF8787]" />
              </div>
              <span className="text-lg font-black text-white">دستیار سرخ</span>
            </div>
            <p className="text-xs leading-relaxed text-neutral-400">
              دستیار هوشمند مدیریت پروژه برای تیم‌های فنی چابک و متخصصان چندمهارتگی با برنامه‌ریزی خودکار و هشدارهای پیشگیرانه ریسک.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#FF8787]">
              <Shield className="h-4 w-4" />
              <span>رمزنگاری پیشرفته و امنیت داده‌های سازمانی</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-white">دسترسی سریع</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setCurrentTab?.('landing')} className="hover:text-[#FF8787] transition">
                  صفحه اصلی و معرفی
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab?.('dashboard')} className="hover:text-[#FF8787] transition">
                  داشبورد و بورد تسک‌ها
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab?.('pricing')} className="hover:text-[#FF8787] transition">
                  تعرفه‌ها و پلن‌های سازمانی
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab?.('support')} className="hover:text-[#FF8787] transition">
                  مرکز پشتیبانی و راهنما
                </button>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-white">ویژگی‌های کلیدی</h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>برنامه‌ریزی خودکار اسپرینت‌ها</li>
              <li>موتور ۱۰ پیشنهاد فنی هوش مصنوعی</li>
              <li>هشدارهای پیشگیرانه Memory Leak</li>
              <li>مدیریت کارآمد تسک‌های همزمان</li>
            </ul>
          </div>

          {/* Contact / Support */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-white">ارتباط با پشتیبانی</h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#C92A2A]" />
                <span>support@sorkh-assistant.io</span>
              </li>
              <li className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-[#C92A2A]" />
                <span>پاسخگویی ۲۴ ساعته تیکت‌ها</span>
              </li>
              <li className="pt-2">
                <button 
                  onClick={() => setCurrentTab?.('support')}
                  className="rounded-lg bg-[#C92A2A] px-4 py-2 text-xs font-semibold text-white shadow hover:bg-[#1A1A1A] transition"
                >
                  ارسال تیکت پشتیبانی
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-12 flex flex-col items-center justify-between border-t border-[#1A1A1A] pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>© ۱۴۰۴ دستیار سرخ. تمام حقوق محفوظ است.</p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            طراحی شده با دقت برای تیم‌های فنی پیشرو
          </p>
        </div>
      </div>
    </footer>
  );
};
