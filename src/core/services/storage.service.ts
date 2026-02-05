class StorageService {
  private isClient = typeof window !== 'undefined';

  // Local Storage
  getItem<T>(key: string): T | null {
    if (!this.isClient) return null;
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  }

  setItem<T>(key: string, value: T): void {
    if (!this.isClient) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  removeItem(key: string): void {
    if (!this.isClient) return;
    localStorage.removeItem(key);
  }

  clear(): void {
    if (!this.isClient) return;
    localStorage.clear();
  }

  // Session Storage
  getSessionItem<T>(key: string): T | null {
    if (!this.isClient) return null;
    try {
      const item = sessionStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  }

  setSessionItem<T>(key: string, value: T): void {
    if (!this.isClient) return;
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to sessionStorage:', error);
    }
  }

  removeSessionItem(key: string): void {
    if (!this.isClient) return;
    sessionStorage.removeItem(key);
  }

  clearSession(): void {
    if (!this.isClient) return;
    sessionStorage.clear();
  }

  // Cookie helpers
  getCookie(name: string): string | null {
    if (!this.isClient) return null;
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
      return parts.pop()?.split(';').shift() || null;
    }
    return null;
  }

  setCookie(name: string, value: string, days: number = 7): void {
    if (!this.isClient) return;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${date.toUTCString()};path=/`;
  }

  removeCookie(name: string): void {
    if (!this.isClient) return;
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
  }
}

export const storageService = new StorageService();
