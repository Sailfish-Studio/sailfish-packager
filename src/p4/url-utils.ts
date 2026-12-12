export const extractProjectId = (text: string): string => {
  const match = text.match(/\d+/);
  if (!match) {
    return '';
  }
  return match[0];
};

export const isValidURL = (str: string): boolean => {
  try {
    const url = new URL(str);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

export const getTitleFromURL = (url: string): string => {
  const match = url.match(/\/([^/]+)\.sb[23]?$/);
  if (match) {
    return match[1] as string;
  }
  return '';
};
