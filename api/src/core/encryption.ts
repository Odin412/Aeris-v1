import CryptoJS from 'crypto-js';

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'your-encryption-key-change-me';

export const encrypt = (text: string): string => {
  return CryptoJS.AES.encrypt(text, ENCRYPTION_KEY).toString();
};

export const decrypt = (encryptedText: string): string => {
  const bytes = CryptoJS.AES.decrypt(encryptedText, ENCRYPTION_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};

export const encryptObject = (obj: Record<string, any>): string => {
  return encrypt(JSON.stringify(obj));
};

export const decryptObject = <T = Record<string, any>>(encryptedText: string): T => {
  const decrypted = decrypt(encryptedText);
  return JSON.parse(decrypted) as T;
};
