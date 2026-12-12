import {writable, type Writable} from 'svelte/store';
// Standard JSON can't represent values such as Infinity, which some options use.
import * as ExtendedJSON from '@sailfish/json';
import merge from './merge.ts';
import serialize from './serialize.ts';

const writablePersistentStore = <T>(key: string, defaultValue: T): Writable<T> => {
  let value = ExtendedJSON.parse(ExtendedJSON.stringify(defaultValue)) as T;
  const rawLocalValue = localStorage.getItem(key);
  const localValue = rawLocalValue === null ? null : ExtendedJSON.parse(rawLocalValue) as T;
  if (localValue) {
    value = merge(localValue, value) as T;
  }
  const store: Writable<T> = writable(value, () => {
    const unsubscribe = store.subscribe((storeValue: T) => {
      const serialized = serialize(storeValue, defaultValue);
      if (serialized === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, ExtendedJSON.stringify(serialized));
      }
    });
    return unsubscribe;
  });
  return store;
};

export default writablePersistentStore;
