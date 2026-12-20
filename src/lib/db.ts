// Core DB and Auth wrapper
import { InMemoryDatabase } from './dbStorage';

const dbInstance = new InMemoryDatabase();

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member';
  status: 'active' | 'suspended';
  profile: Record<string, any>;
  plan?: {
    id: string;
    name: string;
    status: 'pending' | 'approved' | 'rejected' | 'cancelled';
    updated_at: string;
  };
  created_at: string;
  needsProfile?: boolean;
}

let currentUser: UserProfile | null = {
  id: 'usr_owner1',
  name: 'مدیر کل سیستم',
  email: 'owner@sorkh.dev',
  role: 'owner',
  status: 'active',
  profile: { companySize: '10-50', preferredService: 'enterprise' },
  created_at: new Date().toISOString(),
  plan: { id: 'plan_pro', name: 'حرفه ای', status: 'approved', updated_at: new Date().toISOString() }
};

let usersList: UserProfile[] = [
  currentUser,
  {
    id: 'usr_member1',
    name: 'سارا رضایی',
    email: 'sara@example.com',
    role: 'member',
    status: 'active',
    profile: { companySize: '1-10', preferredService: 'standard' },
    created_at: new Date().toISOString(),
    plan: { id: 'plan_starter', name: 'پایه', status: 'approved', updated_at: new Date().toISOString() }
  }
];

let purchasesList: Array<{
  id: string;
  buyer_id: string;
  buyer_name: string;
  planId: string;
  planName: string;
  amount: number;
  currency: string;
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  note?: string;
  created_at: string;
}> = [
  {
    id: 'pur_1',
    buyer_id: 'usr_member1',
    buyer_name: 'سارا رضایی',
    planId: 'plan_starter',
    planName: 'پایه',
    amount: 1500000,
    currency: 'IRT',
    status: 'approved',
    created_at: new Date().toISOString()
  }
];

let contentList: Array<{
  id: string;
  kind: string;
  title: string;
  body: string;
  mediaPath?: string;
  status: 'draft' | 'published';
  created_at: string;
  updated_at: string;
}> = [
  {
    id: 'cnt_1',
    kind: 'text',
    title: 'راهنمای سریع شروع با پلتفرم',
    body: 'با ابزارهای پیشرفته ما می‌توانید پروژه‌های تجاری خود را به سادگی مدیریت کنید و بازدهی تیم را افزایش دهید.',
    status: 'published',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const db = {
  list: (collection: string, opts?: any) => dbInstance.list(collection, opts),
  query: (collection: string, opts?: any) => dbInstance.query(collection, opts),
  get: (collection: string, id: string) => dbInstance.get(collection, id),
  insert: (collection: string, data: any) => dbInstance.insert(collection, data),
  update: (collection: string, id: string, patch: any) => dbInstance.update(collection, id, patch),
  remove: (collection: string, id: string) => dbInstance.remove(collection, id),
  subscribe: (collection: string, cb: (rows: any[]) => void) => dbInstance.subscribe(collection, cb)
};

export const auth = {
  me: async () => {
    return {
      actorId: currentUser ? currentUser.id : null,
      role: currentUser ? currentUser.role : 'member',
      user: currentUser
    };
  },
  login: async ({ email, password }: { email: string; password?: string }) => {
    if (email === 'owner@sorkh.dev') {
      currentUser = usersList[0];
    } else {
      let found = usersList.find(u => u.email === email);
      if (!found) {
        found = {
          id: 'usr_' + Math.random().toString(36).substring(2, 9),
          name: email.split('@')[0],
          email,
          role: 'member',
          status: 'active',
          profile: { companySize: '1-10', preferredService: 'standard' },
          created_at: new Date().toISOString(),
          needsProfile: false
        };
        usersList.push(found);
      }
      currentUser = found;
    }
    return { user: currentUser };
  },
  logout: async () => {
    currentUser = null;
    return true;
  },
  register: async ({ name, email, password, profile }: { name: string; email: string; password: string; profile?: any }) => {
    const existing = usersList.find(u => u.email === email);
    if (existing) {
      currentUser = existing;
      return { user: existing };
    }
    const newUser: UserProfile = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name,
      email,
      role: 'member',
      status: 'active',
      profile: profile || { companySize: '1-10', preferredService: 'standard' },
      created_at: new Date().toISOString(),
      needsProfile: false
    };
    usersList.push(newUser);
    currentUser = newUser;
    return { user: newUser };
  },
  loginWithGoogle: async () => {
    if (!currentUser) {
      currentUser = {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        name: 'کاربر گوگل',
        email: 'google.user@example.com',
        role: 'member',
        status: 'active',
        profile: {},
        created_at: new Date().toISOString(),
        needsProfile: true
      };
      usersList.push(currentUser);
    }
    return { user: currentUser };
  },
  updateProfile: async ({ name, profile }: { name?: string; profile?: any }) => {
    if (!currentUser) throw new Error('Not logged in');
    if (name) currentUser.name = name;
    if (profile) currentUser.profile = { ...currentUser.profile, ...profile };
    currentUser.needsProfile = false;
    return { user: currentUser };
  },
  listUsers: async (search?: string) => {
    let list = [...usersList];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
    }
    return list;
  },
  setUserStatus: async (userId: string, status: 'active' | 'suspended') => {
    const u = usersList.find(item => item.id === userId);
    if (u) {
      u.status = status;
    }
    return true;
  },
  purchasePlan: async ({ planId, planName, amount, currency }: { planId: string; planName: string; amount: number; currency: string }) => {
    if (!currentUser) throw new Error('Not logged in');
    const purchase = {
      id: 'pur_' + Math.random().toString(36).substring(2, 9),
      buyer_id: currentUser.id,
      buyer_name: currentUser.name,
      planId,
      planName,
      amount,
      currency,
      status: 'pending' as const,
      created_at: new Date().toISOString()
    };
    purchasesList.unshift(purchase);
    currentUser.plan = { id: planId, name: planName, status: 'pending', updated_at: new Date().toISOString() };
    return purchase;
  },
  listPurchases: async () => {
    if (!currentUser) return [];
    if (currentUser.role === 'owner') {
      return purchasesList;
    }
    return purchasesList.filter(p => p.buyer_id === currentUser?.id);
  },
  reviewPurchase: async (purchaseId: string, status: 'approved' | 'rejected', note?: string) => {
    const p = purchasesList.find(item => item.id === purchaseId);
    if (p) {
      p.status = status;
      if (note) p.note = note;
      const targetUser = usersList.find(u => u.id === p.buyer_id);
      if (targetUser) {
        targetUser.plan = { id: p.planId, name: p.planName, status, updated_at: new Date().toISOString() };
      }
    }
    return true;
  },
  listContent: async () => {
    if (currentUser && currentUser.role === 'owner') {
      return contentList;
    }
    return contentList.filter(c => c.status === 'published');
  },
  saveContent: async (data: any) => {
    if (data.id) {
      const idx = contentList.findIndex(c => c.id === data.id);
      if (idx !== -1) {
        contentList[idx] = { ...contentList[idx], ...data, updated_at: new Date().toISOString() };
        return contentList[idx];
      }
    }
    const newItem = {
      id: 'cnt_' + Math.random().toString(36).substring(2, 9),
      ...data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    contentList.unshift(newItem);
    return newItem;
  },
  deleteContent: async (contentId: string) => {
    contentList = contentList.filter(c => c.id !== contentId);
    return true;
  },
  uploadMedia: async (file: File) => {
    return {
      path: '/uploads/' + file.name,
      kind: file.type.startsWith('video') ? 'video' : 'image',
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
      mimeType: file.type
    };
  }
};
