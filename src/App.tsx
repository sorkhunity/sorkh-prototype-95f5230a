import React, { useState, useEffect } from 'react';
import { db, auth } from './lib/db';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ArticlesPage } from './components/ArticlesPage';
import { LandingPage } from './components/LandingPage';
import { AuthModal } from './components/AuthModal';
import { 
  Sparkles, Terminal, Shield, ArrowRight, CheckCircle2, Cpu, 
  Layers, Users, Zap, Award, Settings, UserCheck, FileText, Upload, Trash2, Check, X, Clock, ShieldAlert, AlertCircle
} from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [currentTab, setCurrentTab] = useState<string>('landing');
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard' | 'pricing' | 'support' | 'articles'>('landing');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register' | 'admin'>('login');
  
  // Profile modal, admin panel states
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  // Dashboard & Task states
  const [projects, setProjects] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [newProjectName, setNewProjectName] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [selectedTask, setSelectedTask] = useState<any>(null);

  // Pricing & Purchases states
  const [purchases, setPurchases] = useState<any[]>([]);
  const [purchaseLoading, setPurchaseLoading] = useState(false);
  const [purchaseMessage, setPurchaseMessage] = useState('');

  // Admin states
  const [adminUsers, setAdminUsers] = useState<any[]>([]);
  const [adminPurchases, setAdminPurchases] = useState<any[]>([]);
  const [adminContent, setAdminContent] = useState<any[]>([]);
  const [contentTitle, setContentTitle] = useState('');
  const [contentBody, setContentBody] = useState('');
  const [contentType, setContentType] = useState<'text' | 'image' | 'video'>('text');
  const [contentMediaFile, setContentMediaFile] = useState<File | null>(null);
  const [adminSubTab, setAdminSubTab] = useState<'users' | 'org_requests' | 'purchases' | 'content'>('users');
  const [orgRequests, setOrgRequests] = useState<any[]>([]);
  const [adminError, setAdminError] = useState('');
  const [adminSuccess, setAdminSuccess] = useState('');

  // Profile fields state
  const [profileName, setProfileName] = useState('');
  const [profileSkill, setProfileSkill] = useState('');
  const [profileRole, setProfileRole] = useState('');

  useEffect(() => {
    checkAuth();
    loadPublicData();
  }, []);

  async function checkAuth() {
    try {
      const me = await auth.me();
      setCurrentUser(me.user);
      if (me.user) {
        setProfileName(me.user.name || '');
        setProfileSkill(me.user.profile?.skill || '');
        setProfileRole(me.user.profile?.role || '');
        if (me.role === 'owner') {
          loadAdminData();
        }
        loadUserPurchases();
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function loadPublicData() {
    try {
      const p = await db.query('projects', { limit: 10 });
      setProjects(p.rows);
      const t = await db.query('tasks', { limit: 10 });
      setTasks(t.rows);
      const c = await auth.listContent();
      setAdminContent(c || []);
    } catch (e) {
      // Fallback sample data if empty
      setProjects([
        { id: '1', name: 'سامانه پِی‌مایکروسرویس', status: 'active', tech: 'Spring Boot, Redis' },
        { id: '2', name: 'داشبورد آنالیتیکس ریل‌تایم', status: 'active', tech: 'React, Node.js' }
      ]);
      setTasks([
        { id: '1', title: 'بهینه‌سازی کانکشن‌پول دیتابیس', status: 'in_progress', project: 'سامانه پِی‌مایکروسرویس', impact: '۹۴٪' },
        { id: '2', title: 'پیاده‌سازی لایه کشینگ Redis', status: 'todo', project: 'سامانه پِی‌مایکروسرویس', impact: '۸۹٪' }
      ]);
    }
  }

  async function loadUserPurchases() {
    try {
      const p = await auth.listPurchases();
      setPurchases(p || []);
    } catch (e) {
      console.error(e);
    }
  }

  async function loadAdminData() {
    try {
      const usersList = await auth.listUsers('');
      setAdminUsers(usersList || []);
      const purList = await auth.listPurchases();
      setAdminPurchases(purList || []);
      const contList = await auth.listContent();
      setAdminContent(contList || []);
    } catch (e) {
      console.error(e);
    }
  }

  const handleOpenAuth = (tab: 'login' | 'register' | 'admin' = 'login') => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  };

  const handleOpenProfile = () => {
    setProfileModalOpen(true);
  };

  const handleOpenAdmin = async () => {
    try {
      const me = await auth.me();
      if (me.role === 'owner') {
        setAdminModalOpen(true);
        loadAdminData();
      } else {
        setAuthModalTab('admin');
        setAuthModalOpen(true);
      }
    } catch {
      setAuthModalTab('admin');
      setAuthModalOpen(true);
    }
  };

  async function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    try {
      await db.insert('projects', { name: newProjectName, status: 'active', tech: 'TypeScript, AI Engine' });
      setNewProjectName('');
      loadPublicData();
    } catch (err) {
      console.error(err);
    }
  }

  async function handlePurchasePlan(planId: string, planName: string, amount: number) {
    if (!currentUser) {
      handleOpenAuth('login');
      return;
    }
    setPurchaseLoading(true);
    setPurchaseMessage('');
    try {
      await auth.purchasePlan({ planId, planName, amount, currency: 'IRT' });
      setPurchaseMessage('درخواست خرید پلن با موفقیت ثبت شد و در انتظار تایید مدیریت است.');
      loadUserPurchases();
    } catch (err: any) {
      setPurchaseMessage(err.message || 'خطا در ثبت درخواست خرید');
    } finally {
      setPurchaseLoading(false);
    }
  }

  async function handleSaveContent(e: React.FormEvent) {
    e.preventDefault();
    setAdminError('');
    setAdminSuccess('');
    try {
      let mediaPath = '';
      let mediaKind = contentType;
      if (contentMediaFile) {
        const uploadRes = await auth.uploadMedia(contentMediaFile);
        mediaPath = uploadRes.path;
        mediaKind = uploadRes.kind;
      }
      await auth.saveContent({
        kind: mediaKind,
        title: contentTitle,
        body: contentBody,
        mediaPath,
        status: 'published'
      });
      setAdminSuccess('محتوا با موفقیت ذخیره و منتشر شد.');
      setContentTitle('');
      setContentBody('');
      setContentMediaFile(null);
      loadAdminData();
    } catch (err: any) {
      setAdminError(err.message || 'خطا در ذخیره محتوا');
    }
  }

  async function handleDeleteContent(contentId: string) {
    try {
      await auth.deleteContent(contentId);
      loadAdminData();
    } catch (err: any) {
      setAdminError(err.message || 'خطا در حذف محتوا');
    }
  }

  async function handleReviewPurchaseAction(purchaseId: string, status: 'approved' | 'rejected') {
    try {
      await auth.reviewPurchase(purchaseId, status, status === 'approved' ? 'تایید شد توسط مدیر سیستم' : 'رد شد توسط مدیر سیستم');
      loadAdminData();
    } catch (err: any) {
      setAdminError(err.message || 'خطا در بررسی درخواست');
    }
  }

  async function handleToggleUserStatus(userId: string, currentStatus: string) {
    const newStatus = currentStatus === 'suspended' ? 'active' : 'suspended';
    try {
      await auth.setUserStatus(userId, newStatus);
      loadAdminData();
    } catch (err: any) {
      setAdminError(err.message || 'خطا در تغییر وضعیت کاربر');
    }
  }

  return (
    <div className="min-h-screen bg-[#1A1A1A] text-neutral-100 flex flex-col font-sans" dir="rtl">
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        user={currentUser}
        onOpenAuth={handleOpenAuth}
        onOpenProfile={handleOpenProfile}
        onOpenAdmin={handleOpenAdmin}
      />

      <main className="flex-1 bg-[#1A1A1A]">
        {currentTab === 'landing' && (
          <LandingPage
            setCurrentTab={setCurrentTab}
            setCurrentView={setCurrentView}
            setAuthModalOpen={setAuthModalOpen}
            setAuthModalTab={setAuthModalTab}
          />
        )}

        {currentTab === 'dashboard' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#C92A2A]/30 pb-6">
              <div>
                <h1 className="text-3xl font-black text-white">داشبورد پروژه و بورد تسک‌های هوشمند</h1>
                <p className="text-neutral-400 text-sm mt-1">مدیریت خودکار تسک‌ها، پیش‌بینی زمان و دریافت ۱۰ پیشنهاد تکنیکال</p>
              </div>
              <form onSubmit={handleCreateProject} className="flex gap-2">
                <input
                  type="text"
                  placeholder="نام پروژه جدید..."
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  className="px-4 py-2.5 bg-[#1A1A1A] border border-[#FF8787]/40 rounded-xl text-sm text-white focus:outline-none focus:border-[#C92A2A]"
                />
                <button type="submit" className="px-5 py-2.5 bg-[#C92A2A] hover:bg-[#C92A2A]/90 text-white font-bold rounded-xl text-sm transition-all shadow-md">
                  ایجاد پروژه
                </button>
              </form>
            </div>

            {/* Metrics */}
            <div className="grid md:grid-cols-4 gap-6">
              <div className="p-6 bg-[#1A1A1A] border border-[#FF8787]/30 rounded-2xl relative overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-neutral-400 font-medium">پروژه‌های فعال</span>
                  <Layers className="w-5 h-5 text-[#FF8787]" />
                </div>
                <div className="text-3xl font-black text-white">{projects.length}</div>
                <span className="text-[11px] text-[#FF8787] mt-1 block">۲ پروژه در حال اجرا</span>
              </div>

              <div className="p-6 bg-[#1A1A1A] border border-[#FF8787]/30 rounded-2xl relative overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-neutral-400 font-medium">تسک‌های در جریان</span>
                  <Cpu className="w-5 h-5 text-[#C92A2A]" />
                </div>
                <div className="text-3xl font-black text-white">{tasks.length}</div>
                <span className="text-[11px] text-[#C92A2A] mt-1 block">بدون خطای تخمین زمان</span>
              </div>

              <div className="p-6 bg-[#1A1A1A] border border-[#FF8787]/30 rounded-2xl relative overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-neutral-400 font-medium">پیشنهادهای هوش مصنوعی</span>
                  <Sparkles className="w-5 h-5 text-[#FF8787]" />
                </div>
                <div className="text-3xl font-black text-white">۴۸ مورد</div>
                <span className="text-[11px] text-[#FF8787] mt-1 block">۱۰ پیشنهاد برای هر تسک</span>
              </div>

              <div className="p-6 bg-[#1A1A1A] border border-[#FF8787]/30 rounded-2xl relative overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-neutral-400 font-medium">وضعیت پلن اشتراک</span>
                  <Award className="w-5 h-5 text-[#C92A2A]" />
                </div>
                <div className="text-lg font-bold text-white mt-1">
                  {currentUser?.plan ? currentUser.plan.name : 'پلن استارتاپ (آزمایشی)'}
                </div>
                <span className="text-[11px] text-neutral-400 mt-1 block">فعال و تاییدشده</span>
              </div>
            </div>

            {/* Tasks & Technical Recommendations Area */}
            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* Task Board Column */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-[#FF8787]" />
                    <span>بورد تسک‌ها و پیشنهادهای فنی آنی</span>
                  </h3>
                </div>

                <div className="space-y-4">
                  {tasks.map((task, idx) => (
                    <div 
                      key={task.id || idx}
                      onClick={() => setSelectedTask(task)}
                      className="p-5 bg-[#1A1A1A] border border-[#1A1A1A] hover:border-[#FF8787] rounded-2xl transition-all cursor-pointer group"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <span className="text-xs text-[#FF8787] font-semibold">{task.project || 'سامانه پِی‌مایکروسرویس'}</span>
                          <h4 className="text-base font-bold text-white mt-1 group-hover:text-[#FF8787] transition-colors">
                            {task.title}
                          </h4>
                        </div>
                        <span className="px-3 py-1 bg-[#C92A2A]/20 text-[#1A1A1A] text-xs font-bold rounded-lg border border-[#FF8787]/30">
                          {task.impact || 'امتیاز: ۹۴٪'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-neutral-400 pt-3 border-t border-[#1A1A1A]">
                        <span>وضعیت: {task.status === 'in_progress' ? 'در حال انجام' : 'برنامه‌ریزی‌شده'}</span>
                        <span className="text-[#FF8787] font-semibold flex items-center gap-1">
                          <span>مشاهده ۱۰ پیشنهاد فنی</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Recommendations Panel */}
              <div className="space-y-6">
                <div className="p-6 bg-[#1A1A1A] border border-[#FF8787]/40 rounded-2xl">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-[#FF8787]" />
                    <h3 className="text-base font-bold text-white">۱۰ پیشنهاد هوش مصنوعی برای تسک</h3>
                  </div>

                  {selectedTask ? (
                    <div className="space-y-4">
                      <p className="text-xs text-neutral-300 font-medium">مربوط به: {selectedTask.title}</p>
                      
                      <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                        {[
                          { title: 'استفاده از الگوریتم Token Bucket در Redis', category: 'معماری', score: '۹۸٪' },
                          { title: 'تنظیم Connection Pool با HikariCP', category: 'کارایی', score: '۹۵٪' },
                          { title: 'افزودن Circuit Breaker با Resilience4j', category: 'پایداری', score: '۹۲٪' },
                          { title: 'اعمال Index روی کلیدهای جستجوی پرتردد', category: 'دیتابیس', score: '۹۰٪' },
                          { title: 'پیاده‌سازی Async Logging برای جلوگیری از I/O Block', category: 'بهینه‌سازی', score: '۸۸٪' },
                          { title: 'استفاده از JWT با امضای RS256 در گیت‌وی', category: 'امنیت', score: '۸۷٪' },
                          { title: 'تنظیم JVM Garbage Collector روی G1GC', category: 'زیرساخت', score: '۸۶٪' },
                          { title: 'استفاده از gRPC برای ارتباط بین سرویس‌ها', category: 'معماری', score: '۸۵٪' },
                          { title: 'نوشتن Integration Test با Testcontainers', category: 'تست', score: '۸۴٪' },
                          { title: 'مستندسازی خودکار OpenAPI / Swagger', category: 'توسعه', score: '۸۲٪' }
                        ].map((rec, i) => (
                          <div key={i} className="p-3 rounded-xl bg-[#1A1A1A] border border-[#1A1A1A] text-xs space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="text-[#FF8787] font-semibold">{rec.category}</span>
                              <span className="text-neutral-400">تاثیر: {rec.score}</span>
                            </div>
                            <p className="text-neutral-200 font-bold">{rec.title}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-neutral-400 space-y-3">
                      <Terminal className="w-10 h-10 mx-auto text-neutral-600" />
                      <p className="text-xs">یک تسک را از لیست انتخاب کنید تا ۱۰ پیشنهاد فنی تخصصی آنی نمایش داده شود.</p>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {currentTab === 'pricing' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h1 className="text-3xl sm:text-4xl font-black text-white">تعرفه‌های شفاف و پلن‌های تخصصی دستیار سرخ</h1>
              <p className="text-neutral-400 text-sm sm:text-base">
                پلن مناسب تیم فنی خود را انتخاب کنید. با خرید هر پلن، درخواست پرداخت معتبری برای بررسی و تایید مدیریت ثبت می‌شود.
              </p>
            </div>

            {purchaseMessage && (
              <div className="max-w-xl mx-auto p-4 bg-[#C92A2A]/20 border border-[#FF8787] rounded-xl text-center text-sm text-[#1A1A1A]">
                {purchaseMessage}
              </div>
            )}

            <div className="grid md:grid-cols-3 gap-8">
              
              {/* Plan 1 */}
              <div className="p-8 bg-[#1A1A1A] border border-[#1A1A1A] rounded-2xl flex flex-col justify-between space-y-6 hover:border-[#FF8787]/50 transition-all">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#C92A2A]/20 flex items-center justify-center text-[#1A1A1A]">
                    <Layers className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">پلن استارتاپ</h3>
                    <p className="text-xs text-neutral-400 mt-1">مناسب تیم‌های کوچک و توسعه‌دهندگان مستقل</p>
                  </div>
                  <div className="text-3xl font-black text-[#FF8787]">
                    ۲۹ دلار <span className="text-xs text-neutral-400 font-normal">/ ماهانه</span>
                  </div>
                  <ul className="space-y-3 text-xs text-neutral-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF8787]" />
                      <span>تا ۳ پروژه فعال همزمان</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF8787]" />
                      <span>۱۰ پیشنهاد فنی هوش مصنوعی برای هر تسک</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF8787]" />
                      <span>هشدارهای پیشگیرانه کد</span>
                    </li>
                  </ul>
                </div>
                <button
                  disabled={purchaseLoading}
                  onClick={() => handlePurchasePlan('plan_startup', 'پلن استارتاپ', 29)}
                  className="w-full py-3.5 bg-[#C92A2A] hover:bg-[#C92A2A]/90 text-white font-bold rounded-xl transition-all shadow-md text-sm"
                >
                  {purchaseLoading ? 'در حال ثبت...' : 'خرید پلن و ثبت درخواست'}
                </button>
              </div>

              {/* Plan 2 */}
              <div className="p-8 bg-[#1A1A1A] border-2 border-[#FF8787] rounded-2xl flex flex-col justify-between space-y-6 relative shadow-2xl">
                <div className="absolute -top-3.5 right-8 px-4 py-1 bg-[#C92A2A] text-white text-xs font-bold rounded-full shadow-md">
                  محبوب‌ترین تیم‌ها
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#C92A2A]/20 flex items-center justify-center text-[#1A1A1A]">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">پلن حرفه‌ای</h3>
                    <p className="text-xs text-neutral-400 mt-1">مخصوص تیم‌های چابک با سرعت بالا</p>
                  </div>
                  <div className="text-3xl font-black text-[#FF8787]">
                    ۷۹ دلار <span className="text-xs text-neutral-400 font-normal">/ ماهانه</span>
                  </div>
                  <ul className="space-y-3 text-xs text-neutral-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF8787]" />
                      <span>تا ۱۰ پروژه فعال همزمان</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF8787]" />
                      <span>پیشنهادهای نامحدود معماری و امنیت</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF8787]" />
                      <span>یکپارچه‌سازی کامل گیت‌هاب و جیرا</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF8787]" />
                      <span>پشتیبانی اختصاصی مهندسی</span>
                    </li>
                  </ul>
                </div>
                <button
                  disabled={purchaseLoading}
                  onClick={() => handlePurchasePlan('plan_pro', 'پلن حرفه‌ای', 79)}
                  className="w-full py-3.5 bg-[#C92A2A] hover:bg-[#C92A2A]/90 text-white font-bold rounded-xl transition-all shadow-md text-sm"
                >
                  {purchaseLoading ? 'در حال ثبت...' : 'خرید پلن و ثبت درخواست'}
                </button>
              </div>

              {/* Plan 3 */}
              <div className="p-8 bg-[#1A1A1A] border border-[#1A1A1A] rounded-2xl flex flex-col justify-between space-y-6 hover:border-[#FF8787]/50 transition-all">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#C92A2A]/20 flex items-center justify-center text-[#1A1A1A]">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">پلن سازمانی</h3>
                    <p className="text-xs text-neutral-400 mt-1">برای سازمان‌های بزرگ و چندتیمی</p>
                  </div>
                  <div className="text-3xl font-black text-[#FF8787]">
                    نامحدود <span className="text-xs text-neutral-400 font-normal">/ توافقی</span>
                  </div>
                  <ul className="space-y-3 text-xs text-neutral-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF8787]" />
                      <span>پروژه‌های نامحدود</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF8787]" />
                      <span>موتور هوش مصنوعی اختصاصی (Dedicated)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF8787]" />
                      <span>امکان استقرار On-Premise</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF8787]" />
                      <span>مدیر حساب و پشتیبانی ۲۴/۷</span>
                    </li>
                  </ul>
                </div>
                <button
                  disabled={purchaseLoading}
                  onClick={() => handlePurchasePlan('plan_enterprise', 'پلن سازمان', 199)}
                  className="w-full py-3.5 bg-[#C92A2A] hover:bg-[#C92A2A]/90 text-white font-bold rounded-xl transition-all shadow-md text-sm"
                >
                  {purchaseLoading ? 'در حال ثبت...' : 'خرید پلن و ثبت درخواست'}
                </button>
              </div>

            </div>

            {/* User Purchases list if signed in */}
            {currentUser && purchases.length > 0 && (
              <div className="mt-16 p-8 bg-[#1A1A1A] border border-[#1A1A1A] rounded-2xl space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#FF8787]" />
                  <span>تاریخچه درخواست‌های خرید شما</span>
                </h3>
                <div className="space-y-3">
                  {purchases.map((pur, i) => (
                    <div key={pur.id || i} className="p-4 bg-[#1A1A1A] border border-[#1A1A1A] rounded-xl flex items-center justify-between text-xs sm:text-sm">
                      <div>
                        <span className="font-bold text-white">{pur.planName}</span>
                        <span className="text-neutral-400 mx-2">({pur.amount} دلار)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full font-bold ${
                          pur.status === 'approved' ? 'bg-[#C92A2A]/20 text-[#1A1A1A] border border-[#FF8787]' :
                          pur.status === 'rejected' ? 'bg-[#C92A2A]/20 text-[#1A1A1A] border border-[#C92A2A]' :
                          'bg-[#C92A2A]/20 text-[#1A1A1A] border border-[#FF8787]'
                        }`}>
                          {pur.status === 'approved' ? 'تاییدشده' : pur.status === 'rejected' ? 'رد شده' : 'در انتظار تایید مدیر'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {currentTab === 'content' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="border-b border-[#C92A2A]/30 pb-6">
              <h1 className="text-3xl font-black text-white">محتوا و مقالات تخصصی مهندسی نرم‌افزار</h1>
              <p className="text-neutral-400 text-sm mt-1">مطالعه آخرین مقالات، ویدیوهای آموزشی و راهنماهای معماری منتشر شده توسط تیم دستیار سرخ</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {adminContent.filter(c => c.status === 'published').length > 0 ? (
                adminContent.filter(c => c.status === 'published').map((item, idx) => (
                  <div key={item.id || idx} className="p-6 bg-[#1A1A1A] border border-[#1A1A1A] hover:border-[#FF8787]/50 rounded-2xl space-y-4 transition-all">
                    <span className="px-2.5 py-1 bg-[#C92A2A]/20 text-[#1A1A1A] text-[11px] font-bold rounded-md">
                      {item.kind === 'video' ? 'ویدیو آموزشی' : item.kind === 'image' ? 'گرافیک معماری' : 'مقاله تخصصی'}
                    </span>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-neutral-300 leading-relaxed line-clamp-3">{item.body}</p>
                    
                    {item.mediaUrl && item.kind === 'image' && (
                      <img src={item.mediaUrl} alt={item.title} className="w-full h-40 object-cover rounded-xl mt-2" />
                    )}
                    {item.mediaUrl && item.kind === 'video' && (
                      <video controls preload="none" src={item.mediaUrl} className="w-full h-40 object-cover rounded-xl mt-2" />
                    )}
                  </div>
                ))
              ) : (
                <div className="col-span-full p-12 text-center text-neutral-400 space-y-4 bg-[#1A1A1A] border border-[#1A1A1A] rounded-2xl">
                  <FileText className="w-12 h-12 mx-auto text-neutral-600" />
                  <p className="text-sm">هنوز محتوای پابلیکی بارگذاری نشده است. مقالات به زودی اضافه خواهند شد.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {currentTab === 'support' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-3xl font-black text-white">پشتیبانی تخصصی و سوالات متداول</h1>
              <p className="text-neutral-400 text-sm">تیم مهندسی دستیار سرخ در تمام مراحل توسعه و یکپارچه‌سازی همراه شماست.</p>
            </div>

            <div className="space-y-4">
              {[
                { q: 'چگونه وب‌هوک گیت‌هاب را متصل کنیم؟', a: 'از طریق تنظیمات پروژه، کلید دسترسی مخزن را وارد کرده تا رویدادهای Push و PR به صورت خودکار تحلیل شوند.' },
                { q: 'موتور پیشنهادهای هوش مصنوعی چگونه کار می‌کند؟', a: 'با استفاده از مدل‌های اختصاصی آموزش‌دیده روی الگوهای معماری تمیز (Clean Architecture) و پترن‌های میکروسرویس.' },
                { q: 'آیا امکان استقرار On-Premise وجود دارد؟', a: 'بله، در پلن سازمانی امکان نصب و اجرای کامل سامانه روی سرورهای اختصاصی شما فراهم است.' }
              ].map((faq, i) => (
                <div key={i} className="p-6 bg-[#1A1A1A] border border-[#1A1A1A] rounded-2xl space-y-2">
                  <h3 className="text-base font-bold text-white">{faq.q}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer setCurrentTab={setCurrentTab} />

      {/* Admin Panel Modal / View */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-[#1A1A1A] border border-[#C92A2A] w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#1A1A1A] border-b border-[#C92A2A]/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C92A2A] flex items-center justify-center text-white font-bold">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">پنل مدیریت سیستم (دستیار سرخ)</h2>
                  <p className="text-xs text-[#FF8787]">مدیریت کاربران، بررسی درخواست‌های خرید پلن و مدیریت محتوا</p>
                </div>
              </div>
              <button
                onClick={() => setAdminModalOpen(false)}
                className="w-9 h-9 rounded-xl bg-[#1A1A1A] border border-neutral-700 flex items-center justify-center text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Sub-tabs */}
            <div className="flex border-b border-[#1A1A1A] bg-[#1A1A1A] px-6 gap-4">
              <button
                onClick={() => setAdminSubTab('users')}
                className={`py-3 px-4 text-sm font-bold border-b-2 transition-all ${
                  adminSubTab === 'users' ? 'border-[#C92A2A] text-white' : 'border-transparent text-neutral-400'
                }`}
              >
                مدیریت کاربران ({adminUsers.length})
              </button>
              <button
                onClick={() => setAdminSubTab('org_requests')}
                className={`py-3 px-4 text-sm font-bold border-b-2 transition-all ${
                  adminSubTab === 'org_requests' ? 'border-[#C92A2A] text-white' : 'border-transparent text-neutral-400'
                }`}
              >
                خدمات سازمانی ({orgRequests.length})
              </button>
              <button
                onClick={() => setAdminSubTab('purchases')}
                className={`py-3 px-4 text-sm font-bold border-b-2 transition-all ${
                  adminSubTab === 'purchases' ? 'border-[#C92A2A] text-white' : 'border-transparent text-neutral-400'
                }`}
              >
                درخواست‌های خرید ({adminPurchases.length})
              </button>
              <button
                onClick={() => setAdminSubTab('content')}
                className={`py-3 px-4 text-sm font-bold border-b-2 transition-all ${
                  adminSubTab === 'content' ? 'border-[#C92A2A] text-white' : 'border-transparent text-neutral-400'
                }`}
              >
                مدیریت محتوا و رسانه ({adminContent.length})
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {adminError && (
                <div className="p-4 bg-[#C92A2A]/20 border border-[#C92A2A] rounded-xl text-xs text-[#1A1A1A]">
                  {adminError}
                </div>
              )}
              {adminSuccess && (
                <div className="p-4 bg-[#C92A2A]/20 border border-[#FF8787] rounded-xl text-xs text-[#1A1A1A]">
                  {adminSuccess}
                </div>
              )}

              {/* Users Tab */}
              {adminSubTab === 'users' && (
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-white">لیست کاربران سیستم</h3>
                  <div className="space-y-3">
                    {adminUsers.map((u, i) => (
                      <div key={u.id || i} className="p-4 bg-[#1A1A1A] border border-[#1A1A1A] rounded-xl flex items-center justify-between text-xs sm:text-sm">
                        <div className="space-y-1">
                          <div className="font-bold text-white flex items-center gap-2">
                            <span>{u.name}</span>
                            <span className="px-2 py-0.5 bg-[#C92A2A]/20 text-[#1A1A1A] text-[10px] rounded">{u.role}</span>
                          </div>
                          <div className="text-neutral-400 font-mono">{u.email}</div>
                          {u.profile && (
                            <div className="text-xs text-neutral-300">تخصص: {u.profile.skill || 'نامشخص'} | نقش: {u.profile.role || 'فنی'}</div>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-2.5 py-1 rounded text-xs font-bold ${u.status === 'suspended' ? 'bg-[#C92A2A]/20 text-[#1A1A1A]' : 'bg-[#C92A2A]/20 text-[#1A1A1A]'}`}>
                            {u.status === 'suspended' ? 'مسدود' : 'فعال'}
                          </span>
                          <button
                            onClick={() => handleToggleUserStatus(u.id, u.status)}
                            className="px-3 py-1.5 bg-[#1A1A1A] border border-neutral-700 hover:border-[#FF8787] rounded-lg text-xs text-neutral-300 transition-all"
                          >
                            {u.status === 'suspended' ? 'فعال‌سازی' : 'مسدود کردن'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Purchases Tab */}
              {adminSubTab === 'purchases' && (
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-white">بررسی درخواست‌های خرید پلن</h3>
                  <div className="space-y-3">
                    {adminPurchases.map((pur, i) => (
                      <div key={pur.id || i} className="p-4 bg-[#1A1A1A] border border-[#1A1A1A] rounded-xl flex items-center justify-between text-xs sm:text-sm">
                        <div className="space-y-1">
                          <div className="font-bold text-white">{pur.planName} - {pur.amount} {pur.currency || 'IRT'}</div>
                          <div className="text-neutral-400">شناسه کاربر خریدار: {pur.actor_id}</div>
                          <div className="text-xs text-neutral-300">وضعیت: <span className="text-[#FF8787] font-bold">{pur.status}</span></div>
                        </div>
                        <div className="flex items-center gap-2">
                          {pur.status !== 'approved' && (
                            <button
                              onClick={() => handleReviewPurchaseAction(pur.id, 'approved')}
                              className="px-3 py-1.5 bg-[#C92A2A] hover:bg-[#C92A2A]/90 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>تایید</span>
                            </button>
                          )}
                          {pur.status !== 'rejected' && (
                            <button
                              onClick={() => handleReviewPurchaseAction(pur.id, 'rejected')}
                              className="px-3 py-1.5 bg-[#1A1A1A] border border-neutral-700 hover:border-[#C92A2A] text-[#C92A2A] rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>رد</span>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Content Tab */}
              {adminSubTab === 'content' && (
                <div className="space-y-6">
                  <div className="p-6 bg-[#1A1A1A] border border-[#1A1A1A] rounded-xl space-y-4">
                    <h3 className="text-base font-bold text-white">انتشار محتوا، مقاله، تصویر یا ویدیو جدید</h3>
                    <form onSubmit={handleSaveContent} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-neutral-300 mb-1">عنوان محتوا</label>
                          <input
                            type="text"
                            required
                            placeholder="مثلاً: راهنمای بهینه‌سازی کوئری‌های پستی..."
                            value={contentTitle}
                            onChange={(e) => setContentTitle(e.target.value)}
                            className="w-full px-4 py-2.5 bg-[#1A1A1A] border border-neutral-700 rounded-xl text-sm text-white focus:outline-none focus:border-[#C92A2A]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-neutral-300 mb-1">نوع محتوا</label>
                          <select
                            value={contentType}
                            onChange={(e) => setContentType(e.target.value as any)}
                            className="w-full px-4 py-2.5 bg-[#1A1A1A] border border-neutral-700 rounded-xl text-sm text-white focus:outline-none focus:border-[#C92A2A]"
                          >
                            <option value="text">مقاله متنی</option>
                            <option value="image">تصویر / گرافیک</option>
                            <option value="video">ویدیو آموزشی</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-neutral-300 mb-1">متن یا توضیحات</label>
                        <textarea
                          rows={3}
                          required
                          placeholder="متن کامل مقاله یا توضیحات رسانه..."
                          value={contentBody}
                          onChange={(e) => setContentBody(e.target.value)}
                          className="w-full px-4 py-2.5 bg-[#1A1A1A] border border-neutral-700 rounded-xl text-sm text-white focus:outline-none focus:border-[#C92A2A]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-neutral-300 mb-1">فایل رسانه (تصویر یا ویدیو اختیاری)</label>
                        <input
                          type="file"
                          accept="image/*,video/*"
                          onChange={(e) => setContentMediaFile(e.target.files?.[0] || null)}
                          className="w-full text-xs text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#C92A2A] file:text-white hover:file:bg-[#C92A2A]/90"
                        />
                      </div>

                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-[#C92A2A] hover:bg-[#C92A2A]/90 text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center gap-2"
                      >
                        <Upload className="w-4 h-4" />
                        <span>ذخیره و انتشار محتوا</span>
                      </button>
                    </form>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-white">محتواهای ثبت‌شده در سیستم</h4>
                    {adminContent.map((item, i) => (
                      <div key={item.id || i} className="p-4 bg-[#1A1A1A] border border-[#1A1A1A] rounded-xl flex items-center justify-between text-xs sm:text-sm">
                        <div className="space-y-1">
                          <div className="font-bold text-white flex items-center gap-2">
                            <span>{item.title}</span>
                            <span className="px-2 py-0.5 bg-[#C92A2A]/20 text-[#1A1A1A] text-[10px] rounded">{item.kind}</span>
                          </div>
                          <p className="text-xs text-neutral-400 line-clamp-1">{item.body}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteContent(item.id)}
                          className="p-2 bg-[#1A1A1A] border border-neutral-700 hover:border-[#C92A2A] text-[#C92A2A] rounded-lg transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
        )}

      {authModalOpen && (
        <AuthModal
          initialTab={authModalTab}
          onClose={() => setAuthModalOpen(false)}
          onSuccess={() => {
            setAuthModalOpen(false);
            checkAuth();
          }}
        />
      )}
      {currentView === 'articles' && <ArticlesPage />}
    </div>
  );
}