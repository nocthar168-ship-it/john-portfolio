let state = { playing: false, loading: true, error: false, blocked: false };
const listeners = new Set();
let toggleHandler = null;

export function getSoundtrackSnapshot() {
  return state;
}

export function subscribeSoundtrack(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function updateSoundtrack(partial) {
  const next = { ...state, ...partial };

  if (
    next.playing === state.playing &&
    next.loading === state.loading &&
    next.error === state.error &&
    next.blocked === state.blocked
  ) {
    return;
  }

  state = next;
  listeners.forEach((listener) => listener());
}

export function setSoundtrackToggle(handler) {
  toggleHandler = handler;
}

export function toggleSoundtrack() {
  if (typeof toggleHandler === 'function') toggleHandler();
}
