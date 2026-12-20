import React from 'react';
import { 
  Sparkles, Terminal, Shield, ArrowRight, CheckCircle2, Cpu, 
  Layers, Users, Zap, Award, Check, Clock, ShieldAlert, AlertCircle 
} from 'lucide-react';

interface LandingPageProps {
  setCurrentTab: (tab: string) => void;
  setCurrentView: (view: any) => void;
  setAuthModalOpen: (open: boolean) => void;
  setAuthModalTab: (tab: 'login' | 'register' | 'admin') => void;
}

export function LandingPage({ setCurrentTab, setCurrentView, setAuthModalOpen, setAuthModalTab }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#C92A2A] text-neutral-100 font-sans" dir="rtl">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden border-b border-[#1A1A1A]/20 bg-gradient-to-b from-[#C92A2A] to-[#A01E1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-right">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1A1A]/40 border border-[#FF8787]/40 text-[#FF8787] text-xs font-bold shadow-sm">
                <Sparkles className="w-4 h-4 text-[#FF8787]" />
                <span>نسل جدید دستیار هوشمند تیم‌های نرم‌افزاری چابک</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
                مدیریت پروژه و <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FF8787] to-neutral-200">پیشنهادهای فنی</span> با هوش مصنوعی
              </h1>

              <p className="text-base sm:text-lg text-neutral-100/90 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                دستیار سرخ ابزار حرفه‌ای برای تیم‌های فنی و متخصصان چندمهارتگی است که با برنامه‌ریزی خودکار اسپرینت‌ها، موتور ۱۰ پیشنهاد تکنیکال و هشدارهای پیشگیرانه ریسک، سرعت تحویل نرم‌افزار را تا ۳ برابر افزایش می‌دهد.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
                <button
                  onClick={() => setCurrentView?.('dashboard')}
                  className="px-6 py-3.5 bg-[#1A1A1A] hover:bg-neutral-900 text-white font-bold text-sm rounded-xl shadow-xl transition-all flex items-center gap-2 group border border-[#FF8787]/30"
                >
                  <span>ورود به داشبورد و بورد تسک‌ها</span>
                  <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => { setAuthModalTab?.('register'); setAuthModalOpen?.(true); }}
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-xl border border-white/20 transition-all backdrop-blur-sm"
                >
                  ثبت‌نام رایگان متخصصان
                </button>
              </div>

              {/* Key Trust Stats */}
              <div className="pt-8 grid grid-cols-3 gap-4 border-t border-white/10 text-center lg:text-right">
                <div>
                  <div className="text-2xl font-black text-white">۳x</div>
                  <div className="text-xs text-neutral-200 mt-1">سرعت تحویل اسپرینت</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">۱۰+</div>
                  <div className="text-xs text-neutral-200 mt-1">پیشنهاد فنی هوشمند</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">۹۹.۸٪</div>
                  <div className="text-xs text-neutral-200 mt-1">دقت تخمین ددلاین‌ها</div>
                </div>
              </div>

            </div>

            {/* Hero Image / Illustration */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden shadow-2xl border-4 border-[#1A1A1A]/35 bg-[#1A1A1A]">
                <img 
                  src="/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg" 
                  alt="توسعه‌دهنده نرم‌افزار با دستیار سرخ"
                  className="w-full h-80 sm:h-96 object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-4 right-4 left-4 p-4 bg-[#1A1A1A]/90 backdrop-blur-md rounded-xl border border-[#FF8787]/30">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#C92A2A] flex items-center justify-center text-white font-bold">
                      <Cpu className="w-5 h-5 text-[#FF8787]" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">تحلیل خودکار معماری میکروسرویس</div>
                      <div className="text-[10px] text-[#FF8787]">موتور هوش مصنوعی دستیار سرخ فعال است</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-20 bg-[#FF8787] text-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="px-3 py-1 bg-[#1A1A1A] text-white text-xs font-bold rounded-full">
              قابلیت‌های کلیدی دستیار سرخ
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A] tracking-tight">
              چرا تیم‌های فنی پیشرو، دستیار سرخ را انتخاب می‌کنند؟
            </h2>
            <p className="text-sm sm:text-base text-neutral-900 leading-relaxed">
              ترکیبی قدرتمند از اتوماسیون هوشمند تسک‌ها، مدل‌های تخمین زمانی دقیق و بررسی خودکار کدهای شما.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="bg-[#1A1A1A] text-white p-8 rounded-2xl shadow-xl border border-neutral-800 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#C92A2A] flex items-center justify-center text-[#FF8787]">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">برنامه‌ریزی خودکار اسپرینت‌ها</h3>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  سیستم به صورت خودکار تسک‌ها را بر اساس مهارت متخصصان، بار کاری و تاریخ تحویل مرتب کرده و اسپرینت‌های بهینه می‌سازد.
                </p>
              </div>
              <ul className="space-y-2 text-xs text-[#FF8787] border-t border-neutral-800 pt-4">
                <li className="flex items-center gap-2"><Check className="w-4 h-4" /> تخصیص هوشمند نیروی انسانی</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4" /> بالانس خودکار بار کاری تسک‌ها</li>
              </ul>
            </div>

            <div className="bg-[#1A1A1A] text-white p-8 rounded-2xl shadow-xl border border-neutral-800 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#C92A2A] flex items-center justify-center text-[#FF8787]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">۱۰ پیشنهاد فنی هوش مصنوعی</h3>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  برای هر تسک یا چالش معماری، موتور هوش مصنوعی ۱۰ راهکار مهندسی با کد نمونه و درجه تاثیرگذاری ارائه می‌دهد.
                </p>
              </div>
              <ul className="space-y-2 text-xs text-[#FF8787] border-t border-neutral-800 pt-4">
                <li className="flex items-center gap-2"><Check className="w-4 h-4" /> تحلیل کدهای فرانت‌اند و بک‌اند</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4" /> مقایسه سناریوهای پformance</li>
              </ul>
            </div>

            <div className="bg-[#1A1A1A] text-white p-8 rounded-2xl shadow-xl border border-neutral-800 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#C92A2A] flex items-center justify-center text-[#FF8787]">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">هشدارهای پیشگیرانه ریسک</h3>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  شناسایی زودهنگام گلوگاه‌ها، Memory Leakها و خطاهای احتمالی در دیتابیس پیش از انتشار نسخه در محیط تولید.
                </p>
              </div>
              <ul className="space-y-2 text-xs text-[#FF8787] border-t border-neutral-800 pt-4">
                <li className="flex items-center gap-2"><Check className="w-4 h-4" /> مانیتورینگ آنی ددلاین‌ها</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4" /> گزارش امنیت و کیفیت کد</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Quick Navigation Cards */}
      <section className="py-20 bg-[#1A1A1A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl font-black">بخش‌های اصلی سامانه دستیار سرخ</h2>
            <p className="text-sm text-neutral-400">به سرعت به ابزارها، مقالات آموزشی و تعرفه‌های سازمانی دسترسی داشته باشید.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            
            <div 
              onClick={() => setCurrentView?.('dashboard')}
              className="bg-[#252525] p-6 rounded-2xl border border-neutral-800 hover:border-[#FF8787] cursor-pointer transition group"
            >
              <Terminal className="w-8 h-8 text-[#FF8787] mb-4" />
              <h3 className="text-base font-bold mb-2 group-hover:text-[#FF8787] transition">داشبورد و بورد تسک‌ها</h3>
              <p className="text-xs text-neutral-400">مدیریت کانبان پروژه‌ها، تسک‌ها و دریافت راهکارهای فنی.</p>
            </div>

            <div 
              onClick={() => setCurrentView?.('pricing')}
              className="bg-[#252525] p-6 rounded-2xl border border-neutral-800 hover:border-[#FF8787] cursor-pointer transition group"
            >
              <Award className="w-8 h-8 text-[#FF8787] mb-4" />
              <h3 className="text-base font-bold mb-2 group-hover:text-[#FF8787] transition">تعرفه‌ها و پلن‌ها</h3>
              <p className="text-xs text-neutral-400">پلن‌های پایه، حرفه‌ای و سازمانی مناسب تیم‌های کوچک تا بزرگ.</p>
            </div>

            <div 
              onClick={() => setCurrentView?.('articles')}
              className="bg-[#252525] p-6 rounded-2xl border border-neutral-800 hover:border-[#FF8787] cursor-pointer transition group"
            >
              <Terminal className="w-8 h-8 text-[#FF8787] mb-4" />
              <h3 className="text-base font-bold mb-2 group-hover:text-[#FF8787] transition">پایگاه دانش مقالات</h3>
              <p className="text-xs text-neutral-400">مقالات تخصصی معماری نرم‌افزار، دیتابیس و امنیت.</p>
            </div>

            <div 
              onClick={() => setCurrentView?.('support')}
              className="bg-[#252525] p-6 rounded-2xl border border-neutral-800 hover:border-[#FF8787] cursor-pointer transition group"
            >
              <Users className="w-8 h-8 text-[#FF8787] mb-4" />
              <h3 className="text-base font-bold mb-2 group-hover:text-[#FF8787] transition">پشتیبانی و تیکت‌ها</h3>
              <p className="text-xs text-neutral-400">ارتباط مستقیم با تیم فنی و راهنمای جامع استفاده.</p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
