// In-memory robust mock database storage
export class InMemoryDatabase {
  private tables: Record<string, any[]> = {
    projects: [
      {
        id: 'proj_1',
        title: 'سامانه ابری هوشمند سرخ',
        description: 'توسعه پلتفرم ابری برای خودکارسازی فرآیندهای تیم‌های فنی و مانیتورینگ بلادرنگ.',
        status: 'active',
        priority: 'high',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        actor_id: 'usr_owner1'
      }
    ],
    tasks: [
      {
        id: 'task_1',
        project_id: 'proj_1',
        title: 'طراحی معماری میکروسرویس‌ها و کانال‌های ایزوله',
        description: 'بررسی الگوهای Event Sourcing و CQRS برای سرویس‌های پربار.',
        status: 'in_progress',
        priority: 'high',
        deadline: '۱۴۰۳/۱۲/۱۵',
        assignee: 'سارا رضایی',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        actor_id: 'usr_owner1'
      },
      {
        id: 'task_2',
        project_id: 'proj_1',
        title: 'بهینه‌سازی ایندکس‌های دیتابیس PostgreSQL',
        description: 'بررسی کوئری‌های کند و ایجاد ایندکس‌های ترکیبی برای کاهش بار سرور.',
        status: 'todo',
        priority: 'medium',
        deadline: '۱۴۰۳/۱۲/۲۰',
        assignee: 'علی محمدی',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        actor_id: 'usr_owner1'
      }
    ]
  };

  constructor() {
    // load from localStorage if available
    try {
      const saved = localStorage.getItem('sorkh_app_db_v1');
      if (saved) {
        this.tables = JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load DB from localStorage', e);
    }
  }

  private persist() {
    try {
      localStorage.setItem('sorkh_app_db_v1', JSON.stringify(this.tables));
    } catch (e) {
      console.error('Failed to save DB to localStorage', e);
    }
  }

  async list(collection: string, opts?: { where?: Record<string, any>; sort?: { field: string; dir: 'asc' | 'desc' } }): Promise<any[]> {
    let rows = this.tables[collection] || [];
    if (opts?.where) {
      rows = rows.filter(row => {
        return Object.entries(opts.where!).every(([k, v]) => row[k] === v);
      });
    }
    if (opts?.sort) {
      const { field, dir } = opts.sort;
      rows = [...rows].sort((a, b) => {
        if (a[field] < b[field]) return dir === 'asc' ? -1 : 1;
        if (a[field] > b[field]) return dir === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return rows;
  }

  async query(collection: string, opts?: { limit?: number; offset?: number; where?: Record<string, any>; search?: { q: string; fields: string[] }; order?: { field: string; dir: 'asc' | 'desc' } }): Promise<{ rows: any[]; total: number; limit: number; offset: number }> {
    let rows = this.tables[collection] || [];
    
    if (opts?.where) {
      rows = rows.filter(row => {
        return Object.entries(opts.where!).every(([k, v]) => row[k] === v);
      });
    }

    if (opts?.search && opts.search.q && opts.search.fields) {
      const q = opts.search.q.toLowerCase().trim();
      rows = rows.filter(row => {
        return opts.search!.fields.some(field => {
          const val = row[field];
          return val && String(val).toLowerCase().includes(q);
        });
      });
    }

    const total = rows.length;

    if (opts?.order) {
      const { field, dir } = opts.order;
      rows = [...rows].sort((a, b) => {
        if (a[field] < b[field]) return dir === 'asc' ? -1 : 1;
        if (a[field] > b[field]) return dir === 'asc' ? 1 : -1;
        return 0;
      });
    }

    const limit = opts?.limit || 50;
    const offset = opts?.offset || 0;
    const paginated = rows.slice(offset, offset + limit);

    return { rows: paginated, total, limit, offset };
  }

  async get(collection: string, id: string): Promise<any | null> {
    const rows = this.tables[collection] || [];
    return rows.find(r => r.id === id) || null;
  }

  async insert(collection: string, data: any): Promise<any> {
    if (!this.tables[collection]) {
      this.tables[collection] = [];
    }
    const id = `${collection.slice(0, 4)}_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
    const now = new Date().toISOString();
    const newRow = {
      id,
      created_at: now,
      updated_at: now,
      ...data
    };
    this.tables[collection].push(newRow);
    this.persist();
    return newRow;
  }

  async update(collection: string, id: string, patch: any): Promise<any> {
    const rows = this.tables[collection] || [];
    const index = rows.findIndex(r => r.id === id);
    if (index === -1) throw new Error(`Row ${id} not found in ${collection}`);
    const updated = {
      ...rows[index],
      ...patch,
      updated_at: new Date().toISOString()
    };
    rows[index] = updated;
    this.persist();
    return updated;
  }

  async remove(collection: string, id: string): Promise<boolean> {
    const rows = this.tables[collection] || [];
    const index = rows.findIndex(r => r.id === id);
    if (index === -1) return false;
    rows.splice(index, 1);
    this.persist();
    return true;
  }

  subscribe(collection: string, cb: () => void): () => void {
    // simple poller/event emitter
    const interval = setInterval(cb, 3000);
    return () => clearInterval(interval);
  }
}
