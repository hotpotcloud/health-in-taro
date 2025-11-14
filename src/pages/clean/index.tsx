import { useState, useEffect } from 'react';
import { View, Text, Checkbox } from '@tarojs/components';
import { useLoad, showToast } from '@tarojs/taro';
import { useAppStore } from '../../store';
import { useTheme } from '../../hooks/useTheme';
import { formatDate, getWeekOfYear } from '../../utils/date';
import type { CleanTask } from '../../types';
import './index.scss';

const DAILY_TASKS = ['洗碗', '垃圾'];
const WEEKLY_TASKS = ['地板', '卫生间', '冰箱整理'];

export default function Clean() {
  const { cleanTasks, updateCleanTask } = useAppStore();
  const { theme } = useTheme();
  const [dailyStatus, setDailyStatus] = useState<Record<string, boolean>>({});
  const [weeklyStatus, setWeeklyStatus] = useState<Record<string, boolean>>({});

  useLoad(() => {
    console.log('Clean page loaded');
    loadTodayTask();
  });

  const loadTodayTask = () => {
    const today = formatDate();
    const todayTask = cleanTasks.find(t => t.date === today);

    if (todayTask) {
      setDailyStatus(todayTask.daily);
      setWeeklyStatus(todayTask.weekly);
    } else {
      const initialDaily = DAILY_TASKS.reduce((acc, task) => ({ ...acc, [task]: false }), {});
      const initialWeekly = WEEKLY_TASKS.reduce((acc, task) => ({ ...acc, [task]: false }), {});
      setDailyStatus(initialDaily);
      setWeeklyStatus(initialWeekly);
    }
  };

  const handleDailyToggle = (task: string, checked: boolean) => {
    const newStatus = { ...dailyStatus, [task]: checked };
    setDailyStatus(newStatus);
    saveTask(newStatus, weeklyStatus);
  };

  const handleWeeklyToggle = (task: string, checked: boolean) => {
    const newStatus = { ...weeklyStatus, [task]: checked };
    setWeeklyStatus(newStatus);
    saveTask(dailyStatus, newStatus);
  };

  const saveTask = (daily: Record<string, boolean>, weekly: Record<string, boolean>) => {
    const task: CleanTask = {
      date: formatDate(),
      daily,
      weekly,
      weekOfYear: getWeekOfYear()
    };
    updateCleanTask(task);
    showToast({ title: '已保存', icon: 'success', duration: 1000 });
  };

  return (
    <View className="clean-page" data-theme={theme}>
      <View className="task-section">
        <Text className="section-title">每日任务</Text>
        <View className="task-list">
          {DAILY_TASKS.map(task => (
            <View key={task} className="task-item">
              <Checkbox
                checked={dailyStatus[task] || false}
                onChange={(e) => handleDailyToggle(task, e.detail.value)}
              />
              <Text className="task-name">{task}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="task-section">
        <Text className="section-title">本周任务</Text>
        <View className="task-list">
          {WEEKLY_TASKS.map(task => (
            <View key={task} className="task-item">
              <Checkbox
                checked={weeklyStatus[task] || false}
                onChange={(e) => handleWeeklyToggle(task, e.detail.value)}
              />
              <Text className="task-name">{task}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="summary">
        <View className="summary-item">
          <Text className="label">每日完成</Text>
          <Text className="value">
            {Object.values(dailyStatus).filter(Boolean).length}/{DAILY_TASKS.length}
          </Text>
        </View>
        <View className="summary-item">
          <Text className="label">本周完成</Text>
          <Text className="value">
            {Object.values(weeklyStatus).filter(Boolean).length}/{WEEKLY_TASKS.length}
          </Text>
        </View>
      </View>
    </View>
  );
}
