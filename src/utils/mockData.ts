// 模拟数据生成器，用于开发测试
import type { UserConfig, Schedule, DietRecord, ExerciseRecord, CleanTask, WeekPlan } from '../types';
import { formatDate, formatDateTime, getWeekOfYear, generateId } from './date';

export const generateMockUserConfig = (): UserConfig => ({
  userId: 'mock_user_001',
  height: 170,
  weight: 65,
  foodAvoid: ['玉米', '山药'],
  wakeTime: '07:00',
  sleepTime: '23:00',
  notification: {
    wake: true,
    lunch: true,
    exercise: true,
    sleep: true
  },
  theme: 'light',
  language: 'zh'
});

export const generateMockSchedule = (): Schedule => ({
  date: formatDate(),
  schedule: [
    { time: '07:00', event: '起床', finish: true },
    { time: '08:30', event: '上班', finish: true },
    { time: '12:00', event: '午餐', finish: false },
    { time: '18:30', event: '晚餐', finish: false },
    { time: '20:00', event: '运动', finish: false },
    { time: '23:00', event: '睡觉', finish: false }
  ]
});

export const generateMockDietRecords = (): DietRecord[] => [
  {
    recordId: generateId(),
    date: formatDate(),
    meal: 'breakfast',
    items: ['鸡蛋', '牛奶', '全麦吐司'],
    calorie: 350,
    createTime: formatDateTime()
  }
];

export const generateMockExerciseRecords = (): ExerciseRecord[] => [
  {
    recordId: generateId(),
    date: formatDate(),
    type: 'core',
    typeName: '核心训练',
    duration: 20,
    createTime: formatDateTime()
  }
];

export const generateMockCleanTask = (): CleanTask => ({
  date: formatDate(),
  daily: {
    '洗碗': true,
    '垃圾': false
  },
  weekly: {
    '地板': false,
    '卫生间': false,
    '冰箱整理': false
  },
  weekOfYear: getWeekOfYear()
});

export const generateMockWeekPlan = (): WeekPlan => ({
  weekOfYear: getWeekOfYear(),
  year: new Date().getFullYear(),
  goals: {
    exercise: { target: 4, completed: 1 },
    lowCarbDinner: { target: 5, completed: 2 }
  },
  mealPlan: [
    { weekday: 1, menu: '牛肉炖胡萝卜' },
    { weekday: 3, menu: '气炸鸡胸' }
  ],
  fridgeList: [
    { foodName: '牛奶', expireDate: '2025-11-20' },
    { foodName: '鸡胸肉', expireDate: '2025-11-16' }
  ]
});

// 初始化所有模拟数据
export const initMockData = () => ({
  userConfig: generateMockUserConfig(),
  schedules: [generateMockSchedule()],
  dietRecords: generateMockDietRecords(),
  exerciseRecords: generateMockExerciseRecords(),
  cleanTasks: [generateMockCleanTask()],
  weekPlans: [generateMockWeekPlan()],
  sleepRecords: []
});
