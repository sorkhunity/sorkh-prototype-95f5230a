// Global database and authentication helper for Sorkh platform
// Provides db operations and auth management

interface DbRecord {
  id: string;
  created_at: string;
  updated_at: string;
  actor_id?: string;
  [key: string]: any;
}

class InMemoryDatabase {
  private storage: Record<string, DbRecord[]> = {};
  private subscribers: Record<string, ((rows: DbRecord[]) => void)[]> = {};

  constructor() {
    // Initialize default collections if needed
    this.storage['tasks'] = [];
    this.storage['recommendations'] = [];
    this.storage['purchases'] = [];
    this.storage['content'] = [];
  }

  private getCollection(name: string): DbRecord[] {
    if (!this.storage[name]) {
      this.storage[name] = [];
    }
    return this.storage[name];
  }

  private notify(name: string) {
    if (this.subscribers[name]) {
      const rows = this.getCollection(name);
      this.subscribers[name].forEach(cb => cb([...rows]));
    }
  }

  async list(collection: string, opts?: { limit?: number; offset?: number; order?: { field: string; dir: 'asc' | 'desc' } }): Promise<DbRecord[]> {
    let rows = [...this.getCollection(collection)];
    if (opts?.order) {
      const { field, dir } = opts.order;
      rows.sort((a, b) => {
        if (a[field] < b[field]) return dir === 'asc' ? -1 : 1;
        if (a[field] > b[field]) return dir === 'asc' ? 1 : -1;
        return 0;
      });
    }
    if (opts?.limit) {
      const offset = opts.offset || 0;
      rows = rows.slice(offset, offset + opts.limit);
    }
    return rows;
  }

  async query(collection: string, opts?: { 
    limit?: number; 
    offset?: number; 
    where?: Record<string, any>; 
    search?: { q: string; fields: string[] }; 
    order?: { field: string; dir: 'asc' | 'desc' } 
  }): Promise<{ rows: DbRecord[]; total: number; limit: number; offset: number }> {
    let rows = [...this.getCollection(collection)];

    if (opts?.where) {
      rows = rows.filter(row => {
        for (const [k, v] of Object.entries(opts.where || {})) {
          if (row[k] !== v) return false;
        }
        return true;
      });
    }

    if (opts?.search && opts.search.q) {
      const q = opts.search.q.toLowerCase().trim();
      const fields = opts.search.fields;
      rows = rows.filter(row => {
        return fields.some(f => {
          const val = row[f];
          return val && String(val).toLowerCase().includes(q);
        });
      });
    }

    const total = rows.length;

    if (opts?.order) {
      const { field, dir } = opts.order;
      rows.sort((a, b) => {
        if (a[field] < b[field]) return dir === 'asc' ? -1 : 1;
        if (a[field] > b[field]) return dir === 'asc' ? 1 : -1;
        return 0;
      });
    }

    const limit = opts?.limit || 50;
    const offset = opts?.offset || 0;
    const paginatedRows = rows.slice(offset, offset + limit);

    return { rows: paginatedRows, total, limit, offset };
  }

  async get(collection: string, id: string): Promise<DbRecord | null> {
    const rows = this.getCollection(collection);
    const found = rows.find(r => r.id === id);
    return found ? { ...found } : null;
  }

  async insert(collection: string, data: Record<string, any>): Promise<DbRecord> {
    const rows = this.getCollection(collection);
    const now = new Date().toISOString();
    const newRecord: DbRecord = {
      ...data,
      id: 'rec_' + Math.random().toString(36).substring(2, 9),
      created_at: now,
      updated_at: now,
    };
    rows.unshift(newRecord);
    this.notify(collection);
    return { ...newRecord };
  }

  async update(collection: string, id: string, patch: Record<string, any>): Promise<DbRecord> {
    const rows = this.getCollection(collection);
    const index = rows.findIndex(r => r.id === id);
    if (index === -1) {
      throw new Error(`Record ${id} not found in collection ${collection}`);
    }
    const updated: DbRecord = {
      ...rows[index],
      ...patch,
      updated_at: new Date().toISOString(),
    };
    rows[index] = updated;
    this.notify(collection);
    return { ...updated };
  }

  async remove(collection: string, id: string): Promise<boolean> {
    const rows = this.getCollection(collection);
    const index = rows.findIndex(r => r.id === id);
    if (index !== -1) {
      rows.splice(index, 1);
      this.notify(collection);
      return true;
    }
    return false;
  }

  subscribe(collection: string, cb: (rows: DbRecord[]) => void): () => void {
    if (!this.subscribers[collection]) {
      this.subscribers[collection] = [];
    }
    this.subscribers[collection].push(cb);
    return () => {
      this.subscribers[collection] = this.subscribers[collection].filter(item => item !== cb);
    };
  }
}

class AuthManager {
  private currentUser: any = null;
  private usersList: any[] = [
    {
      id: 'usr_owner',
      name: 'مدیر کل سامانه (سروش)',
      email: 'owner@sorkh.app',
      role: 'owner',
      status: 'active',
      profile: { goal: 'مدیریت و نظارت جامع مهندسی نرم‌افزار', experience: 'پیشرفته' },
      plan: { id: 'enterprise', name: 'پلن سازمانی هوشمند', status: 'approved', updated_at: new Date().toISOString() },
      created_at: new Date().toISOString()
    }
  ];
  private purchasesList: any[] = [];
  private contentList: any[] = [
    {
      id: 'cnt_1',
      kind: 'text',
      title: 'راهنمای گام‌به‌گام پیاده‌سازی معماری تمیز (Clean Architecture)',
      body: 'در این مقاله نحوه جداسازی لایه‌های دامین، اینفراستراکچر و اینترفیس در پروژه‌های بزرگ لاراول و اسپرینگ‌بوت بررسی می‌شود.',
      status: 'published',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ];

  constructor() {
    const saved = localStorage.getItem('sorkh_auth_user');
    if (saved) {
      try {
        this.currentUser = JSON.parse(saved);
      } catch (e) {
        this.currentUser = null;
      }
    }
  }

  async me() {
    return {
      actorId: this.currentUser ? this.currentUser.id : 'usr_guest',
      role: this.currentUser ? this.currentUser.role : 'member',
      user: this.currentUser ? { ...this.currentUser } : null
    };
  }

  async login(credentials: { email: string; password?: string }) {
    const email = credentials.email.trim().toLowerCase();
    let found = this.usersList.find(u => u.email.toLowerCase() === email);

    if (!found) {
      // Auto register for demo convenience if email is valid
      found = {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        name: email.split('@')[0],
        email: email,
        role: email === 'owner@sorkh.app' ? 'owner' : 'member',
        status: 'active',
        profile: { goal: 'توسعه نرم‌افزار چابک', experience: 'متوسط' },
        plan: null,
        created_at: new Date().toISOString()
      };
      this.usersList.push(found);
    }

    this.currentUser = found;
    localStorage.setItem('sorkh_auth_user', JSON.stringify(found));
    return { user: { ...found } };
  }

  async loginWithGoogle() {
    const googleUser = {
      id: 'usr_google_' + Math.random().toString(36).substring(2, 9),
      name: 'کاربر گوگل',
      email: 'user.google@gmail.com',
      role: 'member',
      status: 'active',
      profile: { goal: 'برنامه‌نویسی فول‌استک', experience: 'حرفه‌ای' },
      plan: null,
      created_at: new Date().toISOString()
    };
    this.usersList.push(googleUser);
    this.currentUser = googleUser;
    localStorage.setItem('sorkh_auth_user', JSON.stringify(googleUser));
    return { user: { ...googleUser } };
  }

  async register(data: { name: string; email: string; password?: string; profile?: any }) {
    const newUser = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name: data.name,
      email: data.email,
      role: data.email === 'owner@sorkh.app' ? 'owner' : 'member',
      status: 'active',
      profile: data.profile || { goal: 'یادگیری و بهبود پروژه', experience: 'متوسط' },
      plan: null,
      created_at: new Date().toISOString()
    };
    this.usersList.push(newUser);
    this.currentUser = newUser;
    localStorage.setItem('sorkh_auth_user', JSON.stringify(newUser));
    return { user: { ...newUser } };
  }

  async logout() {
    this.currentUser = null;
    localStorage.removeItem('sorkh_auth_user');
    return true;
  }

  async updateProfile(patch: { name?: string; profile?: any }) {
    if (!this.currentUser) throw new Error('Not authenticated');
    if (patch.name) this.currentUser.name = patch.name;
    if (patch.profile) this.currentUser.profile = { ...this.currentUser.profile, ...patch.profile };
    localStorage.setItem('sorkh_auth_user', JSON.stringify(this.currentUser));
    return { user: { ...this.currentUser } };
  }

  async listUsers(search?: string) {
    if (search) {
      const q = search.toLowerCase();
      return this.usersList.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
    }
    return [...this.usersList];
  }

  async setUserStatus(userId: string, status: 'active' | 'suspended') {
    const user = this.usersList.find(u => u.id === userId);
    if (user) {
      user.status = status;
    }
    return true;
  }

  async purchasePlan(data: { planId: string; planName: string; amount: number; currency: string }) {
    if (!this.currentUser) throw new Error('Not authenticated');
    const purchase = {
      id: 'pur_' + Math.random().toString(36).substring(2, 9),
      userId: this.currentUser.id,
      userName: this.currentUser.name,
      userEmail: this.currentUser.email,
      planId: data.planId,
      planName: data.planName,
      amount: data.amount,
      currency: data.currency || 'IRT',
      status: 'pending',
      created_at: new Date().toISOString()
    };
    this.purchasesList.unshift(purchase);
    return purchase;
  }

  async listPurchases() {
    return [...this.purchasesList];
  }

  async reviewPurchase(purchaseId: string, status: 'approved' | 'rejected', note?: string) {
    const pur = this.purchasesList.find(p => p.id === purchaseId);
    if (pur) {
      pur.status = status;
      pur.note = note;
      if (status === 'approved') {
        const u = this.usersList.find(user => user.id === pur.userId);
        if (u) {
          u.plan = {
            id: pur.planId,
            name: pur.planName,
            status: 'approved',
            updated_at: new Date().toISOString()
          };
          if (this.currentUser && this.currentUser.id === u.id) {
            this.currentUser = { ...u };
            localStorage.setItem('sorkh_auth_user', JSON.stringify(this.currentUser));
          }
        }
      }
    }
    return true;
  }

  async listContent() {
    return [...this.contentList];
  }

  async saveContent(data: { id?: string; kind: string; title: string; body: string; mediaPath?: string; status: string }) {
    if (data.id) {
      const idx = this.contentList.findIndex(c => c.id === data.id);
      if (idx !== -1) {
        this.contentList[idx] = {
          ...this.contentList[idx],
          ...data,
          updated_at: new Date().toISOString()
        };
        return { ...this.contentList[idx] };
      }
    }
    const newContent = {
      id: 'cnt_' + Math.random().toString(36).substring(2, 9),
      ...data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    this.contentList.unshift(newContent);
    return { ...newContent };
  }

  async deleteContent(contentId: string) {
    this.contentList = this.contentList.filter(c => c.id !== contentId);
    return true;
  }

  async uploadMedia(file: File) {
    return {
      path: '/media/' + file.name,
      kind: file.type.startsWith('video') ? 'video' : 'image',
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
      mimeType: file.type
    };
  }
}

class AIEngine {
  async generate(prompt: string): Promise<string> {
    // Simulate AI response based on prompt context
    return `پیشنهاد هوش مصنوعی تخصصی برای: "${prompt.substring(0, 40)}..."\n1. پیاده‌سازی لایه کشینگ با Redis برای کاهش بار دیتابیس.\n2. استفاده از پترن Circuit Breaker در ارتباطات میکروسرویس‌ها.\n3. بهینه‌سازی ایندکس‌های پایگاه داده.\n4. افزودن تست‌های یکپارچه‌سازی خودکار.\n5. مانیتورینگ دقیق لاگ‌ها با سرور الک استک.`;
  }
}

declare global {
  interface Window {
    db: InMemoryDatabase;
    auth: AuthManager;
    ai: AIEngine;
  }
}

export const db = new InMemoryDatabase();
export const auth = new AuthManager();
export const ai = new AIEngine();

// Expose globally for app
if (typeof window !== 'undefined') {
  window.db = db;
  window.auth = auth;
  window.ai = ai;
}
