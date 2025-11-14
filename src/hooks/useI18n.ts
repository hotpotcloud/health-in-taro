import { useMemo } from 'react';
import { useAppStore } from '../store';
import { t as translate, getTranslations, type Language } from '../i18n';

export const useI18n = () => {
  const { userConfig } = useAppStore();
  const lang = (userConfig?.language || 'zh') as Language;

  const t = useMemo(() => {
    return (key: string) => translate(key, lang);
  }, [lang]);

  const translations = useMemo(() => {
    return getTranslations(lang);
  }, [lang]);

  return {
    t,
    lang,
    translations,
  };
};
