import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import Taro from '@tarojs/taro';
import type { UserConfig, Schedule, ScheduleItem, DietRecord, ExerciseRecord, CleanTask, WeekPlan, SleepRecord } from '../types';

interface AppState {
  userConfig: UserConfig | null;
  schedules: Schedule[];
  dietRecords: DietRecord[];
  exerciseRecords: ExerciseRecord[];
  cleanTasks: CleanTask[];
  weekPlans: WeekPlan[];
  sleepRecords: SleepRecord[];
}

interface AppContextType extends AppState {
  setUserConfig: (config: UserConfig) => void;
  addSchedule: (schedule: Schedule) => void;
  updateSchedule: (date: string, schedule: ScheduleItem[]) => void;
  addDietRecord: (record: DietRecord) => void;
  addExerciseRecord: (record: ExerciseRecord) => void;
  updateCleanTask: (task: CleanTask) => void;
  updateWeekPlan: (plan: WeekPlan) => void;
  addSleepRecord: (record: SleepRecord) => void;
}

const STORAGE_KEY = 'solo-life-storage';

const initialState: AppState = {
  userConfig: null,
  schedules: [],
  dietRecords: [],
  exerciseRecords: [],
  cleanTasks: [],
  weekPlans: [],
  sleepRecords: []
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const loadFromStorage = (): AppState => {
  try {
    const data = Taro.getStorageSync(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('加载数据失败:', error);
  }
  return initialState;
};

const saveToStorage = (state: AppState) => {
  try {
    Taro.setStorageSync(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('保存数据失败:', error);
  }
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(initialState);

  useEffect(() => {
    const data = loadFromStorage();
    setState(data);
  }, []);

  useEffect(() => {
    if (state !== initialState) {
      saveToStorage(state);
    }
  }, [state]);

  const setUserConfig = (config: UserConfig) => {
    setState(prev => ({ ...prev, userConfig: config }));
  };

  const addSchedule = (schedule: Schedule) => {
    setState(prev => ({
      ...prev,
      schedules: [...prev.schedules, schedule]
    }));
  };

  const updateSchedule = (date: string, schedule: ScheduleItem[]) => {
    setState(prev => ({
      ...prev,
      schedules: prev.schedules.map(s => 
        s.date === date ? { ...s, schedule } : s
      )
    }));
  };

  const addDietRecord = (record: DietRecord) => {
    setState(prev => ({
      ...prev,
      dietRecords: [...prev.dietRecords, record]
    }));
  };

  const addExerciseRecord = (record: ExerciseRecord) => {
    setState(prev => ({
      ...prev,
      exerciseRecords: [...prev.exerciseRecords, record]
    }));
  };

  const updateCleanTask = (task: CleanTask) => {
    setState(prev => ({
      ...prev,
      cleanTasks: prev.cleanTasks.some(t => t.date === task.date)
        ? prev.cleanTasks.map(t => t.date === task.date ? task : t)
        : [...prev.cleanTasks, task]
    }));
  };

  const updateWeekPlan = (plan: WeekPlan) => {
    setState(prev => ({
      ...prev,
      weekPlans: prev.weekPlans.some(p => p.weekOfYear === plan.weekOfYear && p.year === plan.year)
        ? prev.weekPlans.map(p => p.weekOfYear === plan.weekOfYear && p.year === plan.year ? plan : p)
        : [...prev.weekPlans, plan]
    }));
  };

  const addSleepRecord = (record: SleepRecord) => {
    setState(prev => ({
      ...prev,
      sleepRecords: [...prev.sleepRecords, record]
    }));
  };

  const value: AppContextType = {
    ...state,
    setUserConfig,
    addSchedule,
    updateSchedule,
    addDietRecord,
    addExerciseRecord,
    updateCleanTask,
    updateWeekPlan,
    addSleepRecord
  };

  return React.createElement(AppContext.Provider, { value }, children);
};

export const useAppStore = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppStore must be used within AppProvider');
  }
  return context;
};
