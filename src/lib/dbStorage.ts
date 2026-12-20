// In-memory database & auth session storage
export class InMemoryDatabase {
  private store: Record<string, any[]> = {
    projects: [
      { id: 'proj-1', title: 'سیستم یکپارچه ابری سرخ', description: 'معماری میکروسرویس و مدیریت اسپرینت‌ها', status: 'in_progress', created_at: '2025-01-10T10:00:00Z', actor_id: 'owner-1' },
      { id: 'proj-2', title: 'موتور پیشنهاد هوش مصنوعی', description: 'پردازش زبان طبیعی و تولید راهکارهای کد', status: 'active', created_at: '2025-01-12T11:00:00Z', actor_id: 'owner-1' }
    ],
    tasks: [
      { id: 'task-1', project_id: 'proj-1', title: 'بهینه‌سازی کوئری‌های دیتابیس', description: 'بررسی ایندکس‌ها و کاهش زمان پاسخگویی', status: 'in_progress', priority: 'high', deadline: '1403/12/25', assigned_to: 'علی رضایی', created_at: '2025-01-15T09:00:00Z' },
      { id: 'task-2', project_id: 'proj-1', title: 'پیاده‌سازی مانیتورینگ خطاها', description: 'اتصال لایه لاگ‌گیری به سیستم هشدار هوشمند', status: 'todo', priority: 'medium', deadline: '1403/12/28', assigned_to: 'سارا احمدی', created_at: '2025-01-16T10:00:00Z' },
      { id: 'task-3', project_id: 'proj-2', title: 'طراحی الگوریتم پیشنهاد دهنده ۱۰تایی', description: 'توسعه پرامپت هوشمند برای پیشنهادهای معماری', status: 'done', priority: 'high', deadline: '1403/12/20', assigned_to: 'رضا کریمی', created_at: '2025-01-14T08:30:00Z' }
    ],
    technical_recommendations: [
      { id: 'rec-1', task_id: 'task-1', title: 'استفاده از Redis Caching برای داده‌های پرتکرار', impact: 'کاهش بار دیتابیس تا ۷۰٪', code_snippet: 'await redis.setex(key, 3600, JSON.stringify(data));', created_at: '2025-01-15T10:00:00Z' },
      { id: 'rec-2', task_id: 'task-1', title: 'افزودن Composite Index روی جداول سنگین', impact: 'بهبود سرعت جستجو در جداول حجیم', code_snippet: 'CREATE INDEX idx_user_status ON users(status, created_at);', created_at: '2025-01-15T10:05:00Z' }
    ],
    users: [
      { id: 'user-owner', name: 'مدیر ارشد سرخ', email: 'owner@sorkh.app', role: 'owner', status: 'active', profile: { expertise: 'معماری نرم‌افزار', goal: 'مدیریت و مقیاس‌پذیری تیم‌های فنی' }, plan: { id: 'enterprise', name: 'پلن سازمانی', status: 'approved', updated_at: '2025-01-01T00:00:00Z' }, created_at: '2025-01-01T00:00:00Z' },
      { id: 'user-member-1', name: 'سارا احمدی', email: 'sara@example.com', role: 'member', status: 'active', profile: { expertise: 'توسعه‌دهنده فرانت‌اند', goal: 'تسریع در تحویل اسپرینت‌ها' }, plan: { id: 'pro', name: 'پلن حرفه‌ای', status: 'approved', updated_at: '2025-01-10T00:00:00Z' }, created_at: '2025-01-10T00:00:00Z' }
    ],
    purchases: [
      { id: 'pur-1', user_id: 'user-member-1', user_name: 'سارا احمدی', plan_id: 'pro', plan_name: 'پلن حرفه‌ای', amount: 79, currency: 'USD', status: 'approved', note: 'تایید شد', created_at: '2025-01-10T10:30:00Z' }
    ],
    content: [
      { id: 'cont-1', kind: 'text', title: 'راهنمای جامع اسپرینت‌های چابک با هوش مصنوعی', body: 'در این مقاله بررسی می‌کنیم چطور دستیار سرخ زمان برنامه‌ریزی را به نصف کاهش می‌دهد.', status: 'published', created_at: '2025-01-02T10:00:00Z' }
    ],
    organizational_requests: []
  };

  private listeners: Record<string, Array<() => void>> = {};
  private currentUserId: string = 'user-owner';

  constructor() {
    const savedUser = localStorage.getItem('sorkh_current_user_id');
    if (savedUser) {
      this.currentUserId = savedUser;
    }
  }

  // Database standard methods
  async list(collection: string, opts?: any): Promise<any[]> {
    const rows = this.store[collection] || [];
    return [...rows];
  }

  async query(collection: string, opts?: { where?: Record<string, any>; search?: { q: string; fields: string[] }; order?: { field: string; dir: 'asc' | 'desc' }; limit?: number; offset?: number }): Promise<{ rows: any[]; total: number; limit: number; offset: number }> {
    let rows = [...(this.store[collection] || [])];

    if (opts?.where) {
      rows = rows.filter(row => {
        return Object.entries(opts.where!).every(([k, v]) => row[k] === v);
      });
    }

    if (opts?.search && opts.search.q) {
      const q = opts.search.q.toLowerCase();
      const fields = opts.search.fields || ['title', 'name', 'description'];
      rows = rows.filter(row => {
        return fields.some(f => String(row[f] || '').toLowerCase().includes(q));
      });
    }

    if (opts?.order) {
      const { field, dir } = opts.order;
      rows.sort((a, b) => {
        const valA = a[field] || '';
        const valB = b[field] || '';
        if (valA < valB) return dir === 'asc' ? -1 : 1;
        if (valA > valB) return dir === 'asc' ? 1 : -1;
        return 0;
      });
    } else {
      rows.sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')));
    }

    const total = rows.length;
    const limit = opts?.limit || 50;
    const offset = opts?.offset || 0;
    const paginated = rows.slice(offset, offset + limit);

    return { rows: paginated, total, limit, offset };
  }

  async get(collection: string, id: string): Promise<any | null> {
    const rows = this.store[collection] || [];
    return rows.find(r => r.id === id) || null;
  }

  async insert(collection: string, data: any): Promise<any> {
    if (!this.store[collection]) {
      this.store[collection] = [];
    }
    const id = `${collection.slice(0, 4)}-${Math.random().toString(36).substring(2, 9)}`;
    const now = new Date().toISOString();
    const newRow = { id, created_at: now, updated_at: now, ...data };
    this.store[collection].unshift(newRow);
    this.notify(collection);
    return newRow;
  }

  async update(collection: string, id: string, patch: any): Promise<any> {
    const rows = this.store[collection] || [];
    const index = rows.findIndex(r => r.id === id);
    if (index === -1) throw new Error('Row not found');
    const updated = { ...rows[index], ...patch, updated_at: new Date().toISOString() };
    rows[index] = updated;
    this.notify(collection);
    return updated;
  }

  async remove(collection: string, id: string): Promise<boolean> {
    const rows = this.store[collection] || [];
    const index = rows.findIndex(r => r.id === id);
    if (index === -1) return false;
    rows.splice(index, 1);
    this.notify(collection);
    return true;
  }

  subscribe(collection: string, cb: () => void): () => void {
    if (!this.listeners[collection]) {
      this.listeners[collection] = [];
    }
    this.listeners[collection].push(cb);
    return () => {
      this.listeners[collection] = (this.listeners[collection] || []).filter(item => item !== cb);
    };
  }

  private notify(collection: string) {
    (this.listeners[collection] || []).forEach(cb => {
      try { cb(); } catch (e) { console.error(e); }
    });
  }

  // Auth Methods
  async getCurrentUser(): Promise<{ actorId: string; role: 'owner' | 'admin' | 'member'; user: any | null }> {
    const users = this.store['users'] || [];
    let user = users.find(u => u.id === this.currentUserId);
    if (!user && users.length > 0) {
      user = users[0];
      this.currentUserId = user.id;
    }
    if (!user) {
      return { actorId: '', role: 'member', user: null };
    }
    const role = user.role === 'owner' ? 'owner' : (user.role === 'admin' ? 'admin' : 'member');
    return { actorId: user.id, role, user };
  }

  async login(credentials: { email: string; password?: string }): Promise<{ user: any }> {
    const users = this.store['users'] || [];
    const email = (credentials.email || '').trim().toLowerCase();
    let user = users.find(u => (u.email || '').toLowerCase() === email);

    if (!user) {
      const isOwnerEmail = email === 'owner@sorkh.app' || email.includes('owner');
      user = {
        id: `user-${Math.random().toString(36).substring(2, 9)}`,
        name: isOwnerEmail ? 'مدیر ارشد سرخ' : 'کاربر متخصص',
        email,
        role: isOwnerEmail ? 'owner' : 'member',
        status: 'active',
        profile: { expertise: 'توسعه‌دهنده نرم‌افزار', goal: 'بهبود سرعت تحویل' },
        plan: { id: 'basic', name: 'پلن پایه', status: 'approved', updated_at: new Date().toISOString() },
        created_at: new Date().toISOString()
      };
      users.push(user);
    }

    this.currentUserId = user.id;
    localStorage.setItem('sorkh_current_user_id', user.id);
    return { user };
  }

  async loginWithGoogle(): Promise<{ user: any }> {
    const users = this.store['users'] || [];
    let user = users.find(u => u.id === this.currentUserId);
    if (!user && users.length > 0) {
      user = users[0];
    }
    if (!user) {
      user = {
        id: `user-${Math.random().toString(36).substring(2, 9)}`,
        name: 'کاربر گوگل',
        email: 'google.user@sorkh.app',
        role: 'member',
        status: 'active',
        profile: { expertise: 'متخصص هوش مصنوعی', goal: 'استفاده از ابزارهای اتوماسیون' },
        needsProfile: true,
        created_at: new Date().toISOString()
      };
      users.push(user);
    }
    this.currentUserId = user.id;
    localStorage.setItem('sorkh_current_user_id', user.id);
    return { user };
  }

  async logout(): Promise<void> {
    const users = this.store['users'] || [];
    const ordinary = users.find(u => u.role !== 'owner');
    this.currentUserId = ordinary ? ordinary.id : (users[0]?.id || '');
    localStorage.setItem('sorkh_current_user_id', this.currentUserId);
  }

  async register(data: { name: string; email: string; password?: string; profile?: any }): Promise<{ user: any }> {
    const users = this.store['users'] || [];
    const user = {
      id: `user-${Math.random().toString(36).substring(2, 9)}`,
      name: data.name,
      email: data.email,
      role: data.email.includes('owner') ? 'owner' : 'member',
      status: 'active',
      profile: data.profile || { expertise: 'توسعه‌دهنده نرم‌افزار', goal: 'بهینه‌سازی پروژه‌ها' },
      plan: { id: 'basic', name: 'پلن پایه', status: 'approved', updated_at: new Date().toISOString() },
      created_at: new Date().toISOString()
    };
    users.push(user);
    this.currentUserId = user.id;
    localStorage.setItem('sorkh_current_user_id', user.id);
    return { user };
  }

  async updateProfile(patch: { name?: string; profile?: any }): Promise<{ user: any }> {
    const users = this.store['users'] || [];
    const index = users.findIndex(u => u.id === this.currentUserId);
    if (index === -1) throw new Error('User not found');
    const updated = {
      ...users[index],
      name: patch.name || users[index].name,
      profile: { ...(users[index].profile || {}), ...(patch.profile || {}) },
      needsProfile: false,
      updated_at: new Date().toISOString()
    };
    users[index] = updated;
    return { user: updated };
  }

  async listUsers(searchQuery?: string): Promise<any[]> {
    let users = [...(this.store['users'] || [])];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      users = users.filter(u => (u.name || '').toLowerCase().includes(q) || (u.email || '').toLowerCase().includes(q));
    }
    return users;
  }

  async setUserStatus(userId: string, status: 'active' | 'suspended'): Promise<any> {
    const users = this.store['users'] || [];
    const user = users.find(u => u.id === userId);
    if (user) {
      user.status = status;
    }
    return user;
  }

  async listPurchases(): Promise<any[]> {
    return [...(this.store['purchases'] || [])];
  }

  async purchasePlan(data: { planId: string; planName: string; amount: number; currency: string }): Promise<any> {
    const { user } = await this.getCurrentUser();
    const purchase = {
      id: `pur-${Math.random().toString(36).substring(2, 9)}`,
      user_id: user?.id,
      user_name: user?.name,
      plan_id: data.planId,
      plan_name: data.planName,
      amount: data.amount,
      currency: data.currency,
      status: 'pending',
      created_at: new Date().toISOString()
    };
    if (!this.store['purchases']) this.store['purchases'] = [];
    this.store['purchases'].unshift(purchase);
    if (user) {
      user.plan = { id: data.planId, name: data.planName, status: 'pending', updated_at: new Date().toISOString() };
    }
    return purchase;
  }

  async reviewPurchase(purchaseId: string, status: 'approved' | 'rejected', note?: string): Promise<any> {
    const purchases = this.store['purchases'] || [];
    const pur = purchases.find(p => p.id === purchaseId);
    if (pur) {
      pur.status = status;
      pur.note = note;
      const users = this.store['users'] || [];
      const user = users.find(u => u.id === pur.user_id);
      if (user) {
        user.plan = { id: pur.plan_id, name: pur.plan_name, status, updated_at: new Date().toISOString() };
      }
    }
    return pur;
  }

  async listContent(): Promise<any[]> {
    const { role } = await this.getCurrentUser();
    const list = this.store['content'] || [];
    if (role === 'owner') return [...list];
    return list.filter(c => c.status === 'published');
  }

  async saveContent(data: any): Promise<any> {
    if (!this.store['content']) this.store['content'] = [];
    if (data.id) {
      const index = this.store['content'].findIndex(c => c.id === data.id);
      if (index !== -1) {
        const updated = { ...this.store['content'][index], ...data, updated_at: new Date().toISOString() };
        this.store['content'][index] = updated;
        return updated;
      }
    }
    const newContent = {
      id: `cont-${Math.random().toString(36).substring(2, 9)}`,
      status: 'draft',
      ...data,
      created_at: new Date().toISOString()
    };
    this.store['content'].unshift(newContent);
    return newContent;
  }

  async deleteContent(contentId: string): Promise<boolean> {
    const list = this.store['content'] || [];
    const idx = list.findIndex(c => c.id === contentId);
    if (idx !== -1) {
      list.splice(idx, 1);
      return true;
    }
    return false;
  }

  async uploadMedia(file: any): Promise<any> {
    return {
      path: `media-${Date.now()}.jpg`,
      kind: 'image',
      url: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
      name: file?.name || 'media.jpg',
      size: file?.size || 1024,
      mimeType: file?.type || 'image/jpeg'
    };
  }
}
