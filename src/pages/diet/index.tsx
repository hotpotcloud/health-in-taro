import { useState } from 'react';
import { View, Text, Button, Input } from '@tarojs/components';
import { useLoad, navigateBack, showToast } from '@tarojs/taro';
import { useAppStore } from '../../store';
import { useI18n } from '../../hooks/useI18n';
import { useTheme } from '../../hooks/useTheme';
import { formatDate, formatDateTime, getCurrentMealType, generateId } from '../../utils/date';
import type { DietRecord } from '../../types';
import './index.scss';

const COMMON_FOODS = [
  '鸡蛋', '牛奶', '全麦吐司', '燕麦', '香蕉', '苹果',
  '米饭', '鸡胸肉', '牛肉', '鱼肉', '西兰花', '胡萝卜',
  '番茄', '黄瓜', '生菜', '酸奶', '坚果', '红薯'
];

export default function Diet() {
  const { addDietRecord } = useAppStore();
  const { t } = useI18n();
  const { theme } = useTheme();
  
  const [mealType, setMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>(getCurrentMealType());
  const [selectedFoods, setSelectedFoods] = useState<string[]>([]);
  const [customFood, setCustomFood] = useState('');
  const [calorie, setCalorie] = useState('');

  useLoad(() => {
    console.log('Diet page loaded');
  });

  const MEAL_TYPES = [
    { key: 'breakfast', label: t('diet.breakfast') },
    { key: 'lunch', label: t('diet.lunch') },
    { key: 'dinner', label: t('diet.dinner') },
    { key: 'snack', label: t('diet.snack') }
  ];

  const toggleFood = (food: string) => {
    setSelectedFoods(prev => 
      prev.includes(food) 
        ? prev.filter(f => f !== food)
        : [...prev, food]
    );
  };

  const addCustomFood = () => {
    if (customFood.trim()) {
      setSelectedFoods(prev => [...prev, customFood.trim()]);
      setCustomFood('');
    }
  };

  const handleSave = () => {
    if (selectedFoods.length === 0) {
      showToast({ title: t('diet.selectFoodFirst'), icon: 'none' });
      return;
    }

    const record: DietRecord = {
      recordId: generateId(),
      date: formatDate(),
      meal: mealType,
      items: selectedFoods,
      calorie: parseInt(calorie) || 0,
      createTime: formatDateTime()
    };

    addDietRecord(record);
    showToast({ title: t('diet.saveSuccess'), icon: 'success' });
    
    setTimeout(() => {
      navigateBack();
    }, 1500);
  };

  return (
    <View className={`diet-page theme-${theme}`} data-theme={theme}>
      <View className="meal-tabs">
        {MEAL_TYPES.map(meal => (
          <View
            key={meal.key}
            className={`tab ${mealType === meal.key ? 'active' : ''}`}
            onClick={() => setMealType(meal.key as any)}
          >
            <Text>{meal.label}</Text>
          </View>
        ))}
      </View>

      <View className="content">
        <View className="section">
          <Text className="section-title">{t('diet.selectFood')}</Text>
          <View className="food-tags">
            {COMMON_FOODS.map(food => (
              <View
                key={food}
                className={`food-tag ${selectedFoods.includes(food) ? 'selected' : ''}`}
                onClick={() => toggleFood(food)}
              >
                <Text>{food}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className="section">
          <Text className="section-title">{t('diet.customFood')}</Text>
          <View className="input-card">
            <Input
              className="input"
              placeholder={t('diet.inputFoodName')}
              value={customFood}
              onInput={(e) => setCustomFood(e.detail.value)}
            />
            <Button className="add-btn" onClick={addCustomFood}>{t('diet.addFood')}</Button>
          </View>
        </View>

        <View className="section">
          <Text className="section-title">{t('diet.calorie')}</Text>
          <View className="input-card">
            <Input
              className="calorie-input"
              type="number"
              placeholder={t('diet.inputCalorie')}
              value={calorie}
              onInput={(e) => setCalorie(e.detail.value)}
            />
            <Text className="unit">{t('diet.calorieUnit')}</Text>
          </View>
        </View>

        {selectedFoods.length > 0 && (
          <View className="section">
            <Text className="section-title">{t('diet.selected')}</Text>
            <View className="selected-list">
              {selectedFoods.map((food, index) => (
                <View key={index} className="selected-item">
                  <Text className="food-name">{food}</Text>
                  <Text className="remove" onClick={() => toggleFood(food)}>×</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </View>

      {selectedFoods.length > 0 && (
        <View className="save-button-container">
          <View className="save-button" onClick={handleSave}>
            <Text className="save-text">{t('diet.save')}</Text>
          </View>
        </View>
      )}
    </View>
  );
}
