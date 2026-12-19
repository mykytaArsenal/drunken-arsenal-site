export const BRAND = 'Drunken Arsenal';
export const PRODUCT_NAME = 'Shotwave';
export const SUPPORT_EMAIL = 'drunkenarsenal2026@gmail.com';
export const EARLY_BIRD_DISCOUNT_PERCENT = 10;
export const EARLY_BIRD_LIMIT = 50;
export const INSTAGRAM_URL = 'https://www.instagram.com/drunkenarsenal/';
export const TIKTOK_URL = 'https://www.tiktok.com/@drunkenarsenal';

export function getAppUrl(): string {
  const raw = process.env.APP_URL ?? 'https://drunkenarsenal.com';
  return raw.replace(/\/+$/, '');
}
