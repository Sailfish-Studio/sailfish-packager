import {writable} from 'svelte/store';

interface Task {
  abort: () => void;
}

export const error = writable<string | null>(null);

interface ProgressState {
  progress: number;
  visible: boolean;
  text: string;
}

const progressStore = writable<ProgressState>({
  progress: 0,
  visible: false,
  text: ''
});
export const progress = Object.assign(progressStore, {
  reset: (): void => {
    progressStore.set({
      progress: 0,
      visible: false,
      text: ''
    });
  }
});

const currentTaskStore = writable<Task | null>(null);
export const currentTask = Object.assign(currentTaskStore, {
  replace: (newTask: Task | null): void => {
    currentTaskStore.update((old) => {
      if (old) {
        old.abort();
      }
      return newTask;
    });
  },
  abort: (): void => {
    currentTaskStore.update((old) => {
      if (old) {
        old.abort();
        progress.reset();
      }
      return null;
    });
  }
});

const POSSIBLE_THEMES = [
  'system',
  'dark',
  'light'
] as const;
type Theme = typeof POSSIBLE_THEMES[number];
const THEME_KEY = 'P4.theme';
export const theme = writable<Theme>('system');
try {
  const storedTheme = localStorage.getItem(THEME_KEY);
  if ((POSSIBLE_THEMES as readonly string[]).includes(storedTheme ?? '')) {
    theme.set(storedTheme as Theme);
  }
} catch {
  // Ignore
}
theme.subscribe((value) => {
  try {
    if (value === 'system') {
      localStorage.removeItem(THEME_KEY);
    } else {
      localStorage.setItem(THEME_KEY, value);
    }
  } catch {
    // ignore
  }
});
