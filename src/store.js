
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

const Ctx = createContext(null);
const KEY = 'techlex-v1';

const initialState = {
  favs: [],
  viewed: [],
  days: [],
  recent: [],
};

// Get local date as YYYY-MM-DD
const getToday = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const date = String(d.getDate()).padStart(2, '0');

  return `${year}-${month}-${date}`;
};

const unique = (arr) => [...new Set(arr)];

export function StoreProvider({ children }) {
  const [s, setS] = useState(initialState);
  const [ready, setReady] = useState(false);

  // Load saved data when the app starts
  useEffect(() => {
    const loadData = async () => {
      try {
        const saved = await AsyncStorage.getItem(KEY);

        if (saved) {
          const parsed = JSON.parse(saved);

          setS({
            favs: Array.isArray(parsed.favs) ? parsed.favs : [],
            viewed: Array.isArray(parsed.viewed) ? parsed.viewed : [],
            days: Array.isArray(parsed.days) ? parsed.days : [],
            recent: Array.isArray(parsed.recent) ? parsed.recent : [],
          });
        }
      } catch (error) {
        console.warn('TechLex storage loading error:', error);
      } finally {
        setReady(true);
      }
    };

    loadData();
  }, []);

  // Save data whenever the state changes after loading
  useEffect(() => {
    if (!ready) return;

    const saveData = async () => {
      try {
        await AsyncStorage.setItem(KEY, JSON.stringify(s));
      } catch (error) {
        console.warn('TechLex storage saving error:', error);
      }
    };

    saveData();
  }, [s, ready]);

  // Update state safely
  const update = (callback) => {
    setS((previous) => callback(previous));
  };

  // Calculate learning streak
  const streak = useMemo(() => {
    const today = getToday();
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);

    const yesterday = [
      yesterdayDate.getFullYear(),
      String(yesterdayDate.getMonth() + 1).padStart(2, '0'),
      String(yesterdayDate.getDate()).padStart(2, '0'),
    ].join('-');

    let currentDate = s.days.includes(today)
      ? new Date()
      : yesterdayDate;

    if (
      !s.days.includes(today) &&
      !s.days.includes(yesterday)
    ) {
      return 0;
    }

    let count = 0;

    while (true) {
      const dateKey = [
        currentDate.getFullYear(),
        String(currentDate.getMonth() + 1).padStart(2, '0'),
        String(currentDate.getDate()).padStart(2, '0'),
      ].join('-');

      if (!s.days.includes(dateKey)) break;

      count++;
      currentDate.setDate(currentDate.getDate() - 1);
    }

    return count;
  }, [s.days]);

  const value = useMemo(() => ({
    ...s,

    streak,

    // Check whether a term is a favorite
    isFav: (id) => s.favs.includes(id),

    // Add or remove a favorite
    toggleFav: (id) => {
      update((previous) => ({
        ...previous,
        favs: previous.favs.includes(id)
          ? previous.favs.filter((item) => item !== id)
          : [...previous.favs, id],
      }));
    },

    // Record a viewed term
    view: (id) => {
      update((previous) => ({
        ...previous,
        viewed: unique([...previous.viewed, id]),
        days: unique([...previous.days, getToday()]),
        recent: [
          id,
          ...previous.recent.filter((item) => item !== id),
        ].slice(0, 5),
      }));
    },
  }), [s, streak]);

  // Wait until saved data has loaded
  if (!ready) return null;

  return (
    <Ctx.Provider value={value}>
      {children}
    </Ctx.Provider>
  );
}

export const useStore = () => {
  const context = useContext(Ctx);

  if (!context) {
    throw new Error(
      'useStore must be used inside StoreProvider'
    );
  }

  return context;
};
