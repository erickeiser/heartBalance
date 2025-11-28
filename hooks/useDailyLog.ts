import { useState, useEffect } from 'react';
import { DailyLog } from '../types';

export const useDailyLog = (storageKey: string) => {
  const [log, setLog] = useState<DailyLog>({});
  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD

  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      try {
        setLog(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse daily log", e);
      }
    }
  }, [storageKey]);

  const toggleItem = (itemId: string) => {
    setLog(prev => {
      const todayLog = prev[today] || {};
      const newStatus = !todayLog[itemId];
      
      const newLog = {
        ...prev,
        [today]: {
          ...todayLog,
          [itemId]: newStatus
        }
      };
      
      localStorage.setItem(storageKey, JSON.stringify(newLog));
      return newLog;
    });
  };

  const isCompleted = (itemId: string) => {
    return !!log[today]?.[itemId];
  };

  const getProgress = (totalItems: number) => {
    const todayLog = log[today] || {};
    const completedCount = Object.values(todayLog).filter(Boolean).length;
    return Math.round((completedCount / totalItems) * 100);
  };

  return { toggleItem, isCompleted, getProgress, today };
};