const APP_KEY = 'gymtrack_app_data';

export const defaultData = {
  profile: null,
  workouts: [],
  progress: [],
  settings: {
    theme: 'light',
    lastBackupAt: null,
  },
};

const isBrowser = typeof window !== 'undefined';

const safelyParse = (rawValue) => {
  try {
    return JSON.parse(rawValue);
  } catch {
    return null;
  }
};

export const getData = () => {
  if (!isBrowser) return defaultData;

  const stored = window.localStorage.getItem(APP_KEY);
  if (!stored) {
    return defaultData;
  }

  const parsed = safelyParse(stored);
  if (!parsed) {
    return defaultData;
  }

  return {
    ...defaultData,
    ...parsed,
    settings: {
      ...defaultData.settings,
      ...(parsed.settings || {}),
    },
  };
};

export const saveData = (payload) => {
  if (!isBrowser) return payload;
  const nextData = {
    ...defaultData,
    ...payload,
    settings: {
      ...defaultData.settings,
      ...(payload?.settings || {}),
    },
  };
  window.localStorage.setItem(APP_KEY, JSON.stringify(nextData));
  return nextData;
};

export const updateData = (updater) => {
  const current = getData();
  const updated = typeof updater === 'function' ? updater(current) : { ...current, ...updater };
  return saveData(updated);
};

export const deleteData = (key) => {
  if (!isBrowser) return defaultData;
  if (!key) {
    window.localStorage.removeItem(APP_KEY);
    return defaultData;
  }

  return updateData((current) => {
    const nextData = { ...current };
    delete nextData[key];
    return {
      ...defaultData,
      ...nextData,
    };
  });
};

export const appendWorkout = (workout) =>
  updateData((current) => ({
    ...current,
    workouts: [workout, ...current.workouts],
  }));

export const updateWorkoutById = (id, updates) =>
  updateData((current) => ({
    ...current,
    workouts: current.workouts.map((item) => (item.id === id ? { ...item, ...updates } : item)),
  }));

export const removeWorkoutById = (id) =>
  updateData((current) => ({
    ...current,
    workouts: current.workouts.filter((item) => item.id !== id),
  }));

export const appendProgressEntry = (entry) =>
  updateData((current) => {
    const existingIndex = current.progress.findIndex((item) => item.date === entry.date);
    const nextProgress = [...current.progress];

    if (existingIndex >= 0) {
      nextProgress[existingIndex] = { ...nextProgress[existingIndex], ...entry };
    } else {
      nextProgress.push(entry);
    }

    nextProgress.sort((a, b) => new Date(a.date) - new Date(b.date));

    return {
      ...current,
      progress: nextProgress,
      profile: current.profile
        ? {
            ...current.profile,
            weight: entry.weight,
          }
        : current.profile,
    };
  });

export const exportAppData = () => {
  const snapshot = getData();
  return JSON.stringify(snapshot, null, 2);
};

export const importAppData = async (file) => {
  const text = await file.text();
  const parsed = safelyParse(text);

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid backup file.');
  }

  return saveData({
    ...defaultData,
    ...parsed,
    settings: {
      ...defaultData.settings,
      ...(parsed.settings || {}),
    },
  });
};

export { APP_KEY };
