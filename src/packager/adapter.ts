export interface PackagerAdapter {
  [key: string]: unknown;
}

export let Adapter: unknown = null;

export const setAdapter = (newAdapter: unknown): void => {
  Adapter = newAdapter;
};
