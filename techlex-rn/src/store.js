import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Ctx = createContext(null);
const KEY = 'techlex-v1';
const day = (d) => d.toISOString().slice(0, 10);
const uniq = (a) => [...new Set(a)];

export function StoreProvider({ children }) {
  const [s, setS] = useState({ favs: [], viewed: [], days: [], recent: [] });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((v) => { if (v) setS(JSON.parse(v)); }).finally(() => setReady(true));
  }, []);

  const update = (f) => setS((p) => { const n = f(p); AsyncStorage.setItem(KEY, JSON.stringify(n)); return n; });

  const streak = () => {
    const d = new Date();
    if (!s.days.includes(day(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (s.days.includes(day(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  };

  const value = {
    ...s,
    streak: streak(),
    isFav: (id) => s.favs.includes(id),
    toggleFav: (id) => update((p) => ({ ...p, favs: p.favs.includes(id) ? p.favs.filter((x) => x !== id) : [...p.favs, id] })),
    view: (id) => update((p) => ({ ...p, viewed: uniq([...p.viewed, id]), days: uniq([...p.days, day(new Date())]), recent: [id, ...p.recent.filter((x) => x !== id)].slice(0, 5) })),
  };
  return ready ? <Ctx.Provider value={value}>{children}</Ctx.Provider> : null;
}

export const useStore = () => useContext(Ctx);
