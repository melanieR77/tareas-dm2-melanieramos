import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import * as CryptoJS from 'crypto-js';

/**
 * Guarda valores en @capacitor/preferences cifrados con AES.
 * La llave de cifrado se genera aleatoriamente la primera vez que corre la app
 * y se guarda aparte; los valores nunca se almacenan en texto plano.
 */
@Injectable({ providedIn: 'root' })
export class SecureStorageService {
  private readonly KEY_NAME = 'cw_enc_key';
  private readonly PREFIX = 'cw_sec_';
  private cachedKey: string | null = null;

  private async getKey(): Promise<string> {
    if (this.cachedKey) return this.cachedKey;

    const { value } = await Preferences.get({ key: this.KEY_NAME });
    if (value) {
      this.cachedKey = value;
      return value;
    }

    const bytes = new Uint8Array(32);
    crypto.getRandomValues(bytes);
    const newKey = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    await Preferences.set({ key: this.KEY_NAME, value: newKey });
    this.cachedKey = newKey;
    return newKey;
  }

  async set(name: string, value: string): Promise<void> {
    const key = await this.getKey();
    const cipher = CryptoJS.AES.encrypt(value, key).toString();
    await Preferences.set({ key: this.PREFIX + name, value: cipher });
  }

  async get(name: string): Promise<string | null> {
    const { value } = await Preferences.get({ key: this.PREFIX + name });
    if (!value) return null;
    try {
      const key = await this.getKey();
      const plain = CryptoJS.AES.decrypt(value, key).toString(CryptoJS.enc.Utf8);
      return plain || null;
    } catch {
      return null;
    }
  }

  async remove(name: string): Promise<void> {
    await Preferences.remove({ key: this.PREFIX + name });
  }
}
