// 国际化配置
export const translations = {
  zh: {
    appName: '健康生活助手',
    dashboard: '首页',
    records: '记录中心',
    weekPlan: '周计划',
    profile: '我的',
    today: '今天',
    completionRate: '完成度',
    schedule: '今日作息',
    recordDiet: '记录饮食',
    exerciseCheck: '运动打卡',
    cleanTask: '完成清洁',
    diet: '饮食',
    exercise: '运动',
    clean: '清洁',
    completed: '已完成',
    notCompleted: '未完成',
  },
  en: {
    appName: 'SoloLife',
    dashboard: 'Home',
    records: 'Records',
    weekPlan: 'Week Plan',
    profile: 'Profile',
    today: 'Today',
    completionRate: 'Completion',
    schedule: 'Schedule',
    recordDiet: 'Record Diet',
    exerciseCheck: 'Exercise',
    cleanTask: 'Clean',
    diet: 'Diet',
    exercise: 'Exercise',
    clean: 'Clean',
    completed: 'Completed',
    notCompleted: 'Not Completed',
  },
  ja: {
    appName: '一人暮らしアシスタント',
    dashboard: 'ホーム',
    records: '記録',
    weekPlan: '週間計画',
    profile: 'プロフィール',
    today: '今日',
    completionRate: '完了率',
    schedule: 'スケジュール',
    recordDiet: '食事記録',
    exerciseCheck: '運動',
    cleanTask: '掃除',
    diet: '食事',
    exercise: '運動',
    clean: '掃除',
    completed: '完了',
    notCompleted: '未完了',
  }
};

export type Language = keyof typeof translations;

export const t = (key: string, lang: Language = 'zh'): string => {
  const keys = key.split('.');
  let value: any = translations[lang];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
};
