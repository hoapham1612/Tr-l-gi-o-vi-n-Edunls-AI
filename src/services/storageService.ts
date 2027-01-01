/**
 * EDUNLS AI - Storage Service
 * Manages saved lesson plans, exam matrices, and pedagogical documents.
 * Designed with a Firestore-ready repository pattern so it seamlessly plugs
 * into Firebase Firestore when persistence across devices is enabled.
 */

export interface SavedItem {
  id: string;
  type: 'lesson-plan' | 'exam-matrix' | 'review-guide' | 'audit-report';
  title: string;
  subject: string;
  grade: number;
  updatedAt: string;
  data: any;
}

const STORAGE_KEY = 'edunls_saved_items_v1';

export const storageService = {
  /**
   * Get all saved items
   */
  getAll(): SavedItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      return JSON.parse(raw);
    } catch (e) {
      console.warn('Storage read failed:', e);
      return [];
    }
  },

  /**
   * Get saved items by type
   */
  getByType(type: SavedItem['type']): SavedItem[] {
    return this.getAll().filter((item) => item.type === type);
  },

  /**
   * Save or update an item
   */
  save(item: Omit<SavedItem, 'updatedAt'>): SavedItem {
    const items = this.getAll();
    const existingIndex = items.findIndex((i) => i.id === item.id);
    const fullItem: SavedItem = {
      ...item,
      updatedAt: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      items[existingIndex] = fullItem;
    } else {
      items.unshift(fullItem);
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn('Storage write failed:', e);
    }
    return fullItem;
  },

  /**
   * Delete an item by ID
   */
  delete(id: string): boolean {
    const items = this.getAll();
    const filtered = items.filter((i) => i.id !== id);
    if (filtered.length !== items.length) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
        return true;
      } catch (e) {
        console.warn('Storage delete write failed:', e);
      }
    }
    return false;
  },

  /**
   * Check if Firebase is provisioned (returns false if currently using local store)
   */
  isFirebaseActive(): boolean {
    return false; // Will switch to true once user provisions Firebase
  },
};
