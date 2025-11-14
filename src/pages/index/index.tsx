import { useEffect } from 'react';
import { View, Text, Button } from "@tarojs/components";
import { useLoad, switchTab } from "@tarojs/taro";
import { useAppStore } from '../../store';
import { useI18n } from '../../hooks/useI18n';
import { useTheme } from '../../hooks/useTheme';
import { initMockData } from '../../utils/mockData';
import "./index.scss";

export default function Index() {
  const { userConfig, setUserConfig, addSchedule, addDietRecord, addExerciseRecord, updateCleanTask, updateWeekPlan } = useAppStore();
  const { t } = useI18n();
  const { theme } = useTheme();

  useLoad(() => {
    console.log("Welcome page loaded.");
  });

  useEffect(() => {
    // 如果已有用户配置，直接跳转到首页
    if (userConfig) {
      setTimeout(() => {
        switchTab({ url: '/pages/dashboard/index' });
      }, 1000);
    }
  }, [userConfig]);

  // 初始化数据并进入应用
  const handleStart = () => {
    const mockData = initMockData();
    
    setUserConfig(mockData.userConfig);
    mockData.schedules.forEach(s => addSchedule(s));
    mockData.dietRecords.forEach(r => addDietRecord(r));
    mockData.exerciseRecords.forEach(r => addExerciseRecord(r));
    mockData.cleanTasks.forEach(t => updateCleanTask(t));
    mockData.weekPlans.forEach(p => updateWeekPlan(p));

    switchTab({ url: '/pages/dashboard/index' });
  };

  // 直接进入（不初始化数据）
  const handleEnter = () => {
    switchTab({ url: '/pages/dashboard/index' });
  };

  return (
    <View className={`welcome-page theme-${theme}`} data-theme={theme}>
      <View className="logo-section animate-fadeIn">
        <View className="logo-icon animate-bounceIn delay-200">
          <Text className="icon">🏠</Text>
        </View>
        <Text className="app-name animate-slideDown delay-300">{t('welcome.title')}</Text>
        <Text className="app-name-en animate-slideDown delay-400">{t('welcome.subtitle')}</Text>
        <Text className="slogan animate-fadeIn delay-500">{t('welcome.slogan')}</Text>
      </View>

      <View className="features">
        <View className="feature-item animate-slideUp delay-600">
          <Text className="feature-icon">📅</Text>
          <Text className="feature-text">{t('welcome.features.schedule')}</Text>
        </View>
        <View className="feature-item animate-slideUp delay-700">
          <Text className="feature-icon">🍽️</Text>
          <Text className="feature-text">{t('welcome.features.diet')}</Text>
        </View>
        <View className="feature-item animate-slideUp delay-800">
          <Text className="feature-icon">💪</Text>
          <Text className="feature-text">{t('welcome.features.exercise')}</Text>
        </View>
        <View className="feature-item animate-slideUp delay-900">
          <Text className="feature-icon">🧹</Text>
          <Text className="feature-text">{t('welcome.features.clean')}</Text>
        </View>
      </View>

      <View className="actions">
        {!userConfig ? (
          <>
            <Button className="start-btn primary animate-slideUp delay-1000" onClick={handleStart}>
              {t('welcome.startWithData')}
            </Button>
            <Button className="start-btn secondary animate-slideUp delay-1100" onClick={handleEnter}>
              {t('welcome.startDirect')}
            </Button>
          </>
        ) : (
          <View className="loading animate-fadeIn">
            <View className="loading-spinner"></View>
            <Text>{t('welcome.loading')}</Text>
          </View>
        )}
      </View>

      <View className="footer animate-fadeIn delay-1200">
        <Text className="version">v1.0.0</Text>
      </View>
    </View>
  );
}
