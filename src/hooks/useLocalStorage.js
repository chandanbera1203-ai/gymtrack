import { useCallback, useEffect, useMemo, useState } from 'react';
import { getData, saveData, updateData } from '../utils/storage';

export const useLocalStorage = () => {
  const [appData, setAppData] = useState(getData);

  const syncState = useCallback((nextData) => {
    setAppData(nextData);
    return nextData;
  }, []);

  const setData = useCallback(
    (payload) => {
      const nextData = saveData(payload);
      return syncState(nextData);
    },
    [syncState]
  );

  const patchData = useCallback(
    (updater) => {
      const nextData = updateData(updater);
      return syncState(nextData);
    },
    [syncState]
  );

  useEffect(() => {
    const handleStorage = () => setAppData(getData());
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return useMemo(
    () => ({
      appData,
      setData,
      patchData,
      refresh: () => setAppData(getData()),
    }),
    [appData, patchData, setData]
  );
};
