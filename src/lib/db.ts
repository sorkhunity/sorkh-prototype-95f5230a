// Database core methods and auth helper
import { InMemoryDatabase } from './dbStorage';

const dbInstance = new InMemoryDatabase();

export const db = {
  list: (collection: string, opts?: any) => dbInstance.list(collection, opts),
  query: (collection: string, opts?: any) => dbInstance.query(collection, opts),
  get: (collection: string, id: string) => dbInstance.get(collection, id),
  insert: (collection: string, data: any) => dbInstance.insert(collection, data),
  update: (collection: string, id: string, patch: any) => dbInstance.update(collection, id, patch),
  remove: (collection: string, id: string) => dbInstance.remove(collection, id),
  subscribe: (collection: string, cb: () => void) => dbInstance.subscribe(collection, cb)
};

// Auth helper object to satisfy auth.me(), auth.login(), etc.
export const auth = {
  async me(): Promise<{ actorId: string; role: 'owner' | 'admin' | 'member'; user: any | null }> {
    return dbInstance.getCurrentUser();
  },

  async login(credentials: { email: string; password?: string }): Promise<{ user: any }> {
    return dbInstance.login(credentials);
  },

  async loginWithGoogle(): Promise<{ user: any }> {
    return dbInstance.loginWithGoogle();
  },

  async logout(): Promise<void> {
    return dbInstance.logout();
  },

  async register(data: { name: string; email: string; password?: string; profile?: any }): Promise<{ user: any }> {
    return dbInstance.register(data);
  },

  async updateProfile(patch: { name?: string; profile?: any }): Promise<{ user: any }> {
    return dbInstance.updateProfile(patch);
  },

  async listUsers(searchQuery?: string): Promise<any[]> {
    return dbInstance.listUsers(searchQuery);
  },

  async setUserStatus(userId: string, status: 'active' | 'suspended'): Promise<any> {
    return dbInstance.setUserStatus(userId, status);
  },

  async listPurchases(): Promise<any[]> {
    return dbInstance.listPurchases();
  },

  async purchasePlan(data: { planId: string; planName: string; amount: number; currency: string }): Promise<any> {
    return dbInstance.purchasePlan(data);
  },

  async reviewPurchase(purchaseId: string, status: 'approved' | 'rejected', note?: string): Promise<any> {
    return dbInstance.reviewPurchase(purchaseId, status, note);
  },

  async listContent(): Promise<any[]> {
    return dbInstance.listContent();
  },

  async saveContent(data: any): Promise<any> {
    return dbInstance.saveContent(data);
  },

  async deleteContent(contentId: string): Promise<boolean> {
    return dbInstance.deleteContent(contentId);
  },

  async uploadMedia(file: any): Promise<any> {
    return dbInstance.uploadMedia(file);
  }
};
