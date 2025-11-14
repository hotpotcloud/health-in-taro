import { useState } from 'react';
import { View, Text, Button, Input } from '@tarojs/components';
import { useLoad, showToast } from '@tarojs/taro';
import { useAppStore } from '../../store';
import { useTheme } from '../../hooks/useTheme';
import { getWeekOfYear } from '../../utils/date';
import type { WeekPlan, MealPlan } from '../../types';
import './index.scss';

const WEEKDAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

export default function WeekPlanPage() {
  const { weekPlans, updateWeekPlan } = useAppStore();
  const { theme } = useTheme();
  const [currentPlan, setCurrentPlan] = useState<WeekPlan | null>(null);
  const [showMealInput, setShowMealInput] = useState(false);
  const [selectedWeekday, setSelectedWeekday] = useState(1);
  const [mealMenu, setMealMenu] = useState('');

  useLoad(() => {
    console.log('WeekPlan page loaded');
    loadCurrentWeekPlan();
  });

  const loadCurrentWeekPlan = () => {
    const currentYear = new Date().getFullYear();
    const currentWeek = getWeekOfYear();
    
    let plan = weekPlans.find(p => p.year === currentYear && p.weekOfYear === currentWeek);
    
    if (!plan) {
      plan = {
        weekOfYear: currentWeek,
        year: currentYear,
        goals: {
          exercise: { target: 4, completed: 0 },
          lowCarbDinner: { target: 5, completed: 0 }
        },
        mealPlan: [],
        fridgeList: []
      };
    }
    
    setCurrentPlan(plan);
  };

  const addMealPlan = () => {
    if (!mealMenu.trim() || !currentPlan) return;

    const newMealPlan: MealPlan = {
      weekday: selectedWeekday,
      menu: mealMenu.trim()
    };

    const updatedPlan = {
      ...currentPlan,
      mealPlan: [...currentPlan.mealPlan.filter(m => m.weekday !== selectedWeekday), newMealPlan]
    };

    updateWeekPlan(updatedPlan);
    setCurrentPlan(updatedPlan);
    setMealMenu('');
    setShowMealInput(false);
    showToast({ title: '添加成功', icon: 'success' });
  };

  if (!currentPlan) {
    return <View className="weekplan-page" data-theme={theme}>加载中...</View>;
  }

  return (
    <View className="weekplan-page" data-theme={theme}>
      <View className="goals-section">
        <Text className="section-title">本周目标</Text>
        <View className="goal-item">
          <Text className="goal-label">运动</Text>
          <Text className="goal-progress">
            {currentPlan.goals.exercise.completed}/{currentPlan.goals.exercise.target} 次
          </Text>
        </View>
        <View className="goal-item">
          <Text className="goal-label">晚餐低碳水</Text>
          <Text className="goal-progress">
            {currentPlan.goals.lowCarbDinner.completed}/{currentPlan.goals.lowCarbDinner.target} 天
          </Text>
        </View>
      </View>

      <View className="meal-plan-section">
        <View className="section-header">
          <Text className="section-title">带饭计划</Text>
          <Button 
            className="add-btn" 
            size="mini"
            onClick={() => setShowMealInput(true)}
          >
            添加
          </Button>
        </View>

        {showMealInput && (
          <View className="meal-input">
            <View className="weekday-selector">
              {WEEKDAYS.map((day, index) => (
                <View
                  key={index}
                  className={`weekday ${selectedWeekday === index + 1 ? 'active' : ''}`}
                  onClick={() => setSelectedWeekday(index + 1)}
                >
                  <Text>{day}</Text>
                </View>
              ))}
            </View>
            <Input
              className="menu-input"
              placeholder="输入菜单"
              value={mealMenu}
              onInput={(e) => setMealMenu(e.detail.value)}
            />
            <View className="input-actions">
              <Button size="mini" onClick={() => setShowMealInput(false)}>取消</Button>
              <Button size="mini" type="primary" onClick={addMealPlan}>确定</Button>
            </View>
          </View>
        )}

        <View className="meal-list">
          {currentPlan.mealPlan.map((meal, index) => (
            <View key={index} className="meal-item">
              <Text className="weekday">{WEEKDAYS[meal.weekday - 1]}</Text>
              <Text className="menu">{meal.menu}</Text>
            </View>
          ))}
          {currentPlan.mealPlan.length === 0 && (
            <Text className="empty">暂无带饭计划</Text>
          )}
        </View>
      </View>

      <View className="fridge-section">
        <View className="section-header">
          <Text className="section-title">冰箱清单</Text>
        </View>
        <View className="fridge-list">
          {currentPlan.fridgeList.map((item, index) => (
            <View key={index} className="fridge-item">
              <Text className="food-name">{item.foodName}</Text>
              <Text className="expire-date">至 {item.expireDate}</Text>
            </View>
          ))}
          {currentPlan.fridgeList.length === 0 && (
            <Text className="empty">暂无食材</Text>
          )}
        </View>
      </View>
    </View>
  );
}
