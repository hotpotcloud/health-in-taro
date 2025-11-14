// 用户配置
export interface UserConfig {
  userId: string;
  height: number;
  weight: number;
  foodAvoid: string[];
  wakeTime: string;
  sleepTime: string;
  notification: {
    wake: boolean;
    lunch: boolean;
    exercise: boolean;
    sleep: boolean;
  };
  theme?: 'light' | 'dark';
  language?: 'zh' | 'en' | 'ja';
}

// 作息事件
export interface ScheduleItem {
  time: string;
  event: string;
  finish: boolean;
}

// 作息记录
export interface Schedule {
  date: string;
  schedule: ScheduleItem[];
}

// 饮食记录
export interface DietRecord {
  recordId: string;
  date: string;
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  items: string[];
  calorie: number;
  createTime: string;
}

// 运动记录
export interface ExerciseRecord {
  recordId: string;
  date: string;
  type: 'core' | 'walk' | 'hiit' | 'custom';
  typeName: string;
  duration: number;
  createTime: string;
}

// 清洁任务
export interface CleanTask {
  date: string;
  daily: Record<string, boolean>;
  weekly: Record<string, boolean>;
  weekOfYear: number;
}

// 周计划目标
export interface WeekGoal {
  target: number;
  completed: number;
}

// 带饭计划
export interface MealPlan {
  weekday: number;
  menu: string;
}

// 冰箱清单
export interface FridgeItem {
  foodName: string;
  expireDate: string;
}

// 周计划
export interface WeekPlan {
  weekOfYear: number;
  year: number;
  goals: {
    exercise: WeekGoal;
    lowCarbDinner: WeekGoal;
  };
  mealPlan: MealPlan[];
  fridgeList: FridgeItem[];
}

// 睡眠记录
export interface SleepRecord {
  recordId: string;
  date: string;
  sleepTime: string;
  wakeTime: string;
  duration: number;
  quality: 'good' | 'normal' | 'bad';
}
