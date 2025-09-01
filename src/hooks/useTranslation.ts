import { useState } from 'react';
import * as translations from '@translations';

// todo: fix TypeScript-related warning in getNestedTranslation

type LanguageCode = 'en';

const getNestedTranslation = (language: LanguageCode, keys: string[]) => {
  const result = keys.reduce((obj, key) => {
    return obj?.[key];
  }, translations[language]);
  return result as string;
};

const useTranslation = () => {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [fallbackLanguage, setFallbackLanguage] = useState<LanguageCode>('en');

  const translate = (key: string) => {
    const keys = key.split('.');

    return getNestedTranslation(language, keys) ?? getNestedTranslation(fallbackLanguage, keys) ?? key;
  };

  return {
    language,
    setLanguage,
    fallbackLanguage,
    setFallbackLanguage,
    t: translate,
  };
};

export default useTranslation;
