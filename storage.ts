// localStorage, or memory where it's blocked and throws, e.g. in sandboxed frames and some
// private windows, so a choice still holds until the page is closed
const memory = new Map<string, string>(),
  stored = {
    get: (key: string) => {
      try {
        return localStorage.getItem(key);
      } catch {
        return memory.get(key) ?? null;
      }
    },
    set: (key: string, value: string) => {
      try {
        localStorage.setItem(key, value);
      } catch {
        memory.set(key, value);
      }
    },
  };

export { stored };
