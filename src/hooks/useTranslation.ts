import { useState } from 'react';
// import { useLocalStorage } from '../8-useStorage/useStorage';
import * as translations from '@translations';

// todo: fix TypeScript-related warning in getNestedTranslation

type LanguageCode = 'en';

// interface TranslationData {
//   hi: string;
//   bye: string;
//   nested: {
//     value: string;
//   };
// }

const getNestedTranslation = (language: LanguageCode, keys: string[]) => {
  // console.log('GET_NESTED_TRANSLATION keys:', keys);
  const result = keys.reduce((obj, key) => {
    // console.log('obj:', JSON.stringify(obj, null, 2));
    // console.log('key:', JSON.stringify(key, null, 2));
    return obj?.[key];
  }, translations[language]);
  // console.log('RESULT:', result);
  return result as string;
};

const useTranslation = () => {
  // const [language, setLanguage] = useLocalStorage('language', 'en');
  // const [fallbackLanguage, setFallbackLanguage] = useLocalStorage('fallbackLanguage', 'en');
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
