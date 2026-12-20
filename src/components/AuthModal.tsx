import { auth } from "../lib/db";
import React, { useState } from 'react';
import { X, ShieldCheck, Mail, Lock, User, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialTab?: 'login' | 'register' | 'admin';
}

export function AuthModal({ isOpen, onClose, onSuccess, initialTab = 'login' }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register' | 'admin'>(initialTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [specialization, setSpecialization] = useState('معماری نرم‌افزار (Software Architecture)');
  const [technicalRole, setTechnicalRole] = useState('Senior Backend Engineer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Onboarding questionnaire step after Google auth or registration
  const [showOnboarding, setShowOnboarding] = useState(false);

  if (!isOpen) return null;

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (activeTab === 'admin') {
        // Owner admin gate simulation
        if (email.trim().toLowerCase() === 'owner@sorkh.app' || email.trim().toLowerCase().includes('admin')) {
          await auth.login({ email, password: password || 'owner-pass' });
          onSuccess?.();
          onClose?.();
        } else {
          setError('دسترسی رد شد: این ایمیل متعلق به مالک سیستم نیست.');
        }
      } else if (activeTab === 'register') {
        await auth.register({
          name: name || 'متخصص فنی سرخ',
          email,
          password,
          profile: { specialization, technicalRole }
        });
        setShowOnboarding(true);
      } else {
        await auth.login({ email, password });
        onSuccess?.();
        onClose?.();
      }
    } catch (err: any) {
      setError(err?.message || 'خطا در احراز هویت. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSimulate = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await auth.loginWithGoogle();
      if ((res as any)?.needsProfile) {
        setShowOnboarding(true);
      } else {
        onSuccess?.();
        onClose?.();
      }
    } catch (err: any) {
      setError('خطا در ورود با گوگل');
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteOnboarding = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await auth.updateProfile({
        name: name || 'کاربر سرخ',
        profile: { specialization, technicalRole }
      });
      setShowOnboarding(false);
      onSuccess?.();
      onClose?.();
    } catch (err: any) {
      setError('خطا در ذخیره پروفایل');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn" role="dialog" aria-modal="true">
      <div 
        className="absolute inset-0" 
        onClick={onClose} 
      />
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-[#1A1A1A] border border-[#1A1A1A] shadow-2xl text-neutral-100 z-10">
        
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-[#C92A2A] to-[#FF8787] p-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 left-4 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-black/20 rounded-xl">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold">دستیار سرخ</h3>
              <p className="text-xs text-white/90">پلتفرم هوشمند مدیریت پروژه و مهندسی نرم‌افزار</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          {showOnboarding ? (
            <form onSubmit={handleCompleteOnboarding} className="space-y-4">
              <div className="text-center mb-4">
                <h4 className="text-base font-bold text-neutral-100">تکمیل مشخصات تخصصی</h4>
                <p className="text-xs text-neutral-400">برای دریافت پیشنهادهای دقیق‌تر هوش مصنوعی، تخصص خود را مشخص کنید.</p>
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 text-xs bg-[#1A1A1A]/60 border border-[#1A1A1A] text-[#FF8787] rounded-lg" aria-live="polite">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">نام کامل</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  required 
                  placeholder="مثال: پارسا رادمنش"
                  className="w-full px-3 py-2.5 bg-[#1A1A1A] border border-neutral-700 rounded-lg text-sm text-neutral-100 focus:outline-none focus:border-[#FF8787]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">حوزه تخصصی اصلی</label>
                <select 
                  value={specialization} 
                  onChange={e => setSpecialization(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#1A1A1A] border border-neutral-700 rounded-lg text-sm text-neutral-100 focus:outline-none focus:border-[#FF8787]"
                >
                  <option value="معماری نرم‌افزار (Software Architecture)">معماری نرم‌افزار (Software Architecture)</option>
                  <option value="توسعه سمت سرور (Backend & Microservices)">توسعه سمت سرور (Backend & Microservices)</option>
                  <option value="فرانت‌اند و تجربه کاربری (Frontend & UI)">فرانت‌اند و تجربه کاربری (Frontend & UI)</option>
                  <option value="هوش مصنوعی و داده (AI & Data Engineering)">هوش مصنوعی و داده (AI & Data Engineering)</option>
                  <option value="دواپس و زیرساخت ابری (DevOps & Cloud)">دواپس و زیرساخت ابری (DevOps & Cloud)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">عنوان شغلی فنی</label>
                <input 
                  type="text" 
                  value={technicalRole} 
                  onChange={e => setTechnicalRole(e.target.value)} 
                  placeholder="مثال: Lead Tech Architect"
                  className="w-full px-3 py-2.5 bg-[#1A1A1A] border border-neutral-700 rounded-lg text-sm text-neutral-100 focus:outline-none focus:border-[#FF8787]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3 bg-[#C92A2A] hover:bg-[#C92A2A] text-white font-medium rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                {loading ? <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" /> : (
                  <>ورود به داشبورد تخصصی <ArrowRight className="w-4 h-4" /></>
                )}
              </button>
            </form>
          ) : (
            <>
              {/* Tab Selector */}
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#1A1A1A] rounded-xl mb-5 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => { setActiveTab('login'); setError(null); }}
                  className={`py-2 rounded-lg transition-colors ${activeTab === 'login' ? 'bg-[#C92A2A] text-white font-bold' : 'text-neutral-400 hover:text-neutral-200'}`}
                >
                  ورود
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveTab('register'); setError(null); }}
                  className={`py-2 rounded-lg transition-colors ${activeTab === 'register' ? 'bg-[#C92A2A] text-white font-bold' : 'text-neutral-400 hover:text-neutral-200'}`}
                >
                  ثبت‌نام
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveTab('admin'); setError(null); }}
                  className={`py-2 rounded-lg transition-colors flex items-center justify-center gap-1 ${activeTab === 'admin' ? 'bg-[#1A1A1A] border border-[#FF8787]/50 text-[#FF8787] font-bold' : 'text-neutral-400 hover:text-neutral-200'}`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> مالک
                </button>
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 mb-4 text-xs bg-[#1A1A1A]/60 border border-[#1A1A1A] text-[#FF8787] rounded-lg" aria-live="polite">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Google Login Button (Mandatory for Login/Register) */}
              {activeTab !== 'admin' && (
                <>
                  <button
                    type="button"
                    onClick={handleGoogleSimulate}
                    disabled={loading}
                    className="w-full mb-4 flex items-center justify-center gap-3 py-3 px-4 bg-white border border-[#C92A2A] hover:bg-neutral-100 text-[#1A1A1A] font-medium text-sm rounded-xl transition-all shadow-sm"
                  >
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
                      <path fill="#FF8787" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
                      <path fill="#C92A2A" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
                      <path fill="#C92A2A" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
                      <path fill="#FF8787" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
                    </svg>
                    <span>ورود با گوگل</span>
                  </button>

                  <div className="relative flex py-2 items-center mb-4">
                    <div className="flex-grow border-t border-[#1A1A1A]"></div>
                    <span className="flex-shrink mx-4 text-xs text-neutral-500">یا با ایمیل</span>
                    <div className="flex-grow border-t border-[#1A1A1A]"></div>
                  </div>
                </>
              )}

              {/* Email Form */}
              <form onSubmit={handleEmailAuth} className="space-y-3.5">
                {activeTab === 'register' && (
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">نام کامل</label>
                    <div className="relative">
                      <User className="absolute right-3 top-3 w-4 h-4 text-neutral-500" />
                      <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                        placeholder="مثال: سارا رضایی"
                        className="w-full pr-10 pl-3 py-2.5 bg-[#1A1A1A] border border-[#1A1A1A] rounded-xl text-sm text-neutral-100 focus:outline-none focus:border-[#FF8787]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">ایمیل سازمانی</label>
                  <div className="relative">
                    <Mail className="absolute right-3 top-3 w-4 h-4 text-neutral-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                      placeholder={activeTab === 'admin' ? 'owner@sorkh.app' : 'developer@company.com'}
                      className="w-full pr-10 pl-3 py-2.5 bg-[#1A1A1A] border border-[#1A1A1A] rounded-xl text-sm text-neutral-100 focus:outline-none focus:border-[#FF8787]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">گذرواژه</label>
                  <div className="relative">
                    <Lock className="absolute right-3 top-3 w-4 h-4 text-neutral-500" />
                    <input
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      className="w-full pr-10 pl-3 py-2.5 bg-[#1A1A1A] border border-[#1A1A1A] rounded-xl text-sm text-neutral-100 focus:outline-none focus:border-[#FF8787]"
                    />
                  </div>
                </div>

                {activeTab === 'admin' && (
                  <p className="text-xs text-[#1A1A1A] bg-[#FF8787]/10 p-2.5 rounded-lg border border-[#FF8787]/20">
                    ورود مدیریتی نیازمند حساب کاربری مالک سیستم (owner@sorkh.app) می‌باشد.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-3 py-3 bg-[#C92A2A] hover:bg-[#C92A2A] text-white font-medium text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                  ) : (
                    activeTab === 'register' ? 'تکمیل ثبت‌نام تخصصی' : activeTab === 'admin' ? 'ورود به پنل مدیریت' : 'ورود به دستیار سرخ'
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
