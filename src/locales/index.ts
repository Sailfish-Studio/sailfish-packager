import {derived} from 'svelte/store';
import type {Writable} from 'svelte/store';
import writablePersistentStore from '../p4/persistent-store.ts';
import englishMessages from './en.json?unstructure';
import localeNames from './locale-names.json' with {type: 'json'};
import caMessages from './ca.json' with {type: 'json'};
import csMessages from './cs.json' with {type: 'json'};
import deMessages from './de.json' with {type: 'json'};
import esMessages from './es.json' with {type: 'json'};
import fiMessages from './fi.json' with {type: 'json'};
import frMessages from './fr.json' with {type: 'json'};
import huMessages from './hu.json' with {type: 'json'};
import itMessages from './it.json' with {type: 'json'};
import jaMessages from './ja.json' with {type: 'json'};
import koMessages from './ko.json' with {type: 'json'};
import ltMessages from './lt.json' with {type: 'json'};
import nbMessages from './nb.json' with {type: 'json'};
import nlMessages from './nl.json' with {type: 'json'};
import plMessages from './pl.json' with {type: 'json'};
import ptMessages from './pt.json' with {type: 'json'};
import pt_brMessages from './pt-br.json' with {type: 'json'};
import ruMessages from './ru.json' with {type: 'json'};
import slMessages from './sl.json' with {type: 'json'};
import svMessages from './sv.json' with {type: 'json'};
import trMessages from './tr.json' with {type: 'json'};
import ukMessages from './uk.json' with {type: 'json'};
import zh_cnMessages from './zh-cn.json' with {type: 'json'};
import zh_twMessages from './zh-tw.json' with {type: 'json'};

type Messages = Record<string, unknown>;

const allMessages: Record<string, () => unknown> = {
  en: () => englishMessages,
  // Generated code:
  /*===*/
  'ca': () => caMessages,
  'cs': () => csMessages,
  'de': () => deMessages,
  'es': () => esMessages,
  'fi': () => fiMessages,
  'fr': () => frMessages,
  'hu': () => huMessages,
  'it': () => itMessages,
  'ja': () => jaMessages,
  'ko': () => koMessages,
  'lt': () => ltMessages,
  'nb': () => nbMessages,
  'nl': () => nlMessages,
  'pl': () => plMessages,
  'pt': () => ptMessages,
  'pt-br': () => pt_brMessages,
  'ru': () => ruMessages,
  'sl': () => slMessages,
  'sv': () => svMessages,
  'tr': () => trMessages,
  'uk': () => ukMessages,
  'zh-cn': () => zh_cnMessages,
  'zh-tw': () => zh_twMessages,
  /*===*/
};

const ENGLISH_MESSAGES = englishMessages as Messages;

const KNOWN_GOOD_LANGUAGES = ['en', 'es', 'ja', 'nl', 'it', 'sl'];
const getInitialLocale = (): string => [
  navigator.language.toLowerCase(),
  navigator.language.toLowerCase().split('-')[0] ?? ''
].find(i => KNOWN_GOOD_LANGUAGES.includes(i) && Boolean(allMessages[i])) || 'en';

const locale: Writable<string> = writablePersistentStore<string>('P4.locale', getInitialLocale());
locale.subscribe((lang) => {
  if (!allMessages[lang]) {
    locale.set('en');
  }
  document.documentElement.lang = lang;
});

const getProperty = (obj: unknown, id: string): unknown => {
  const parts = id.split('.');
  let cursor: unknown = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!cursor || typeof cursor !== 'object') {
      return null;
    }
    cursor = (cursor as Messages)[parts[i] as string];
    if (!cursor) {
      return null;
    }
  }
  if (!cursor || typeof cursor !== 'object') {
    return null;
  }
  return (cursor as Messages)[parts[parts.length - 1] as string] || null;
};

/** Translated message lookup for the current locale. */
export type TranslateFunction = (id: string) => string;

const translate = derived(locale, (currentLocale): TranslateFunction => {
  const messagesLoader = allMessages[currentLocale];
  if (!messagesLoader) {
    return (id: string): string => id;
  }
  const localMessages = messagesLoader() as Messages;
  return (id: string): string => {
    const local = getProperty(localMessages, id);
    if (typeof local === 'string') {
      return local;
    }
    const english = getProperty(ENGLISH_MESSAGES, id);
    if (typeof english === 'string') {
      return english;
    }
    return id;
  };
});

export {
  locale,
  localeNames,
  translate as _
};
