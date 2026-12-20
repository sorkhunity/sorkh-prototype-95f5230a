import React, { useState } from 'react';
import { Terminal, Shield, CheckCircle2, AlertCircle, X, Loader2 } from 'lucide-react';
import { auth } from '../lib/db';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'login' | 'register';
  onSuccess?: () => void;
  onOpenAdmin?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialTab = 'login', onSuccess, onOpenAdmin }) => {
  const [tab, setTab] = useState<'login' | 'register'>(initialTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [companySize, setCompanySize] = useState('1-10');
  const [preferredService, setPreferredService] = useState('standard');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (tab === 'login') {
        const res = await auth.login({ email, password });
        if (res.user?.role === 'owner' && onOpenAdmin) {
          onOpenAdmin?.();
        }
      } else {
        await auth.register({ name, email, password, profile: { companySize, preferredService } });
      }
      onSuccess?.();
      onClose?.();
    } catch (err: any) {
      setError(err?.message || 'خطا در عملیات ورود/ثبت‌نام. لطفاً مجدد تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await auth.loginWithGoogle();
      if (res.user?.role === 'owner' && onOpenAdmin) {
        onOpenAdmin?.();
      }
      onSuccess?.();
      onClose?.();
    } catch (err: any) {
      setError(err?.message || 'خطا در ورود با گوگل');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-neutral-100 dark:bg-neutral-900 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100">
        <button
          onClick={onClose}
          className="absolute start-4 top-4 rounded-lg p-1 text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
          aria-label="بستن"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C92A2A] text-white">
            <Terminal className="h-6 w-6 text-[#FF8787]" />
          </div>
          <div>
            <h3 className="text-lg font-bold">ورود به پلتفرم ابری سرخ</h3>
            <p className="text-xs text-neutral-500">مدیریت هوشمند تسک‌ها و تیم‌های فنی</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex rounded-xl bg-neutral-100 p-1 dark:bg-neutral-800">
          <button
            type="button"
            onClick={() => setTab('login')}
            className={`flex-1 rounded-lg py-2 text-xs font-semibold transition ${
              tab === 'login' ? 'bg-white text-neutral-900 shadow dark:bg-neutral-700 dark:text-white' : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            ورود به حساب
          </button>
          <button
            type="button"
            onClick={() => setTab('register')}
            className={`flex-1 rounded-lg py-2 text-xs font-semibold transition ${
              tab === 'register' ? 'bg-white text-neutral-900 shadow dark:bg-neutral-700 dark:text-white' : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            ثبت‌نام رایگان
          </button>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700 dark:bg-red-950/50 dark:text-red-300" aria-live="polite">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-4">
          {tab === 'register' && (
            <div>
              <label htmlFor="auth-name" className="mb-1.5 block text-xs font-medium">نام و نام خانوادگی</label>
              <input
                id="auth-name"
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="مثال: سارا رضایی"
                className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-xs focus:border-[#C92A2A] focus:outline-none dark:border-neutral-700 dark:bg-neutral-800"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="mb-1.5 block text-xs font-medium">پست الکترونیک</label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-xs focus:border-[#C92A2A] focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 text-start"
              dir="ltr"
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="mb-1.5 block text-xs font-medium">رمز عبور</label>
            <input
              id="auth-password"
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-xs focus:border-[#C92A2A] focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 text-start"
              dir="ltr"
            />
          </div>

          {tab === 'register' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium">اندازه تیم / شرکت</label>
                <select
                  value={companySize}
                  onChange={e => setCompanySize(e.target.value)}
                  className="w-full rounded-xl border border-neutral-300 px-3 py-2.5 text-xs focus:border-[#C92A2A] focus:outline-none dark:border-neutral-700 dark:bg-neutral-800"
                >
                  <option value="1-10">۱ تا ۱۰ نفر</option>
                  <option value="10-50">۱۰ تا ۵۰ نفر</option>
                  <option value="50+">بیش از ۵۰ نفر</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium">سرویس ترجیحی</label>
                <select
                  value={preferredService}
                  onChange={e => setPreferredService(e.target.value)}
                  className="w-full rounded-xl border border-neutral-300 px-3 py-2.5 text-xs focus:border-[#C92A2A] focus:outline-none dark:border-neutral-700 dark:bg-neutral-800"
                >
                  <option value="standard">استاندارد ابری</option>
                  <option value="enterprise">سازمانی پیشرفته</option>
                  <option value="dedicated">اختصاصی ایمن</option>
                </select>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#1A1A1A] py-3 text-xs font-bold text-white shadow-lg hover:bg-[#C92A2A] transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {tab === 'login' ? 'ورود به حساب کاربری' : 'تکمیل ثبت‌نام و ساخت حساب'}
          </button>
        </form>

        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-200 dark:border-neutral-800" />
          </div>
          <span className="relative bg-white px-3 text-xs text-neutral-400 dark:bg-neutral-900">یا</span>
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#747775] bg-white py-2.5 text-xs font-semibold text-[#1F1F1F] shadow-sm hover:bg-neutral-50 transition dark:bg-white"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
            <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
          </svg>
          <span>ورود با گوگل</span>
        </button>
      </div>
    </div>
  );
};
