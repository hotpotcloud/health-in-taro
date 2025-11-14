import zhCN from './zh-CN';
import enUS from './en-US';
import jaJP from './ja-JP';

export type Language = 'zh' | 'en' | 'ja';

const translations = {
  zh: zhCN,
  en: enUS,
  ja: jaJP,
};

export type TranslationKey = keyof typeof zhCN;

// 获取翻译文本
export const t = (key: string, lang: Language = 'zh'): string => {
  const keys = key.split('.');
  let value: any = translations[lang];
  
  for (const k of keys) {
    value = value?.[k];
    if (value === undefined) break;
  }
  
  return value || key;
};

// 获取当前语言的所有翻译
export const getTranslations = (lang: Language) => {
  return translations[lang];
};

// 语言列表
export const languages = [
  { code: 'zh' as Language, label: '中文', flag: '🇨🇳' },
  { code: 'en' as Language, label: 'English', flag: '🇺🇸' },
  { code: 'ja' as Language, label: '日本語', flag: '🇯🇵' },
];

export default translations;
