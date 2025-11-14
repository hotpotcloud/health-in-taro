import { useState } from 'react';
import { View, Text } from '@tarojs/components';
import { useLoad } from '@tarojs/taro';
import { useAppStore } from '../../store';
import { useTheme } from '../../hooks/useTheme';
import './index.scss';

const TABS = [
  { key: 'diet', label: '饮食' },
  { key: 'exercise', label: '运动' },
  { key: 'sleep', label: '睡眠' },
  { key: 'clean', label: '清洁' }
];

const MEAL_LABELS = {
  breakfast: '早餐',
  lunch: '午餐',
  dinner: '晚餐',
  snack: '零食'
};

export default function Records() {
  const { dietRecords, exerciseRecords, sleepRecords, cleanTasks } = useAppStore();
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState('diet');

  useLoad(() => {
    console.log('Records page loaded');
  });

  const renderDietRecords = () => {
    const sortedRecords = [...dietRecords].sort((a, b) => 
      new Date(b.createTime).getTime() - new Date(a.createTime).getTime()
    );

    return (
      <View className="record-list">
        {sortedRecords.map(record => (
          <View key={record.recordId} className="record-item">
            <View className="record-header">
              <Text className="date">{record.date}</Text>
              <Text className="meal">{MEAL_LABELS[record.meal]}</Text>
            </View>
            <View className="record-content">
              <Text className="foods">{record.items.join('、')}</Text>
              {record.calorie > 0 && (
                <Text className="calorie">{record.calorie} 大卡</Text>
              )}
            </View>
          </View>
        ))}
        {sortedRecords.length === 0 && (
          <View className="empty">暂无饮食记录</View>
        )}
      </View>
    );
  };

  const renderExerciseRecords = () => {
    const sortedRecords = [...exerciseRecords].sort((a, b) => 
      new Date(b.createTime).getTime() - new Date(a.createTime).getTime()
    );

    return (
      <View className="record-list">
        {sortedRecords.map(record => (
          <View key={record.recordId} className="record-item">
            <View className="record-header">
              <Text className="date">{record.date}</Text>
            </View>
            <View className="record-content">
              <Text className="type">{record.typeName}</Text>
              <Text className="duration">{record.duration} 分钟</Text>
            </View>
          </View>
        ))}
        {sortedRecords.length === 0 && (
          <View className="empty">暂无运动记录</View>
        )}
      </View>
    );
  };

  const renderSleepRecords = () => {
    const sortedRecords = [...sleepRecords].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return (
      <View className="record-list">
        {sortedRecords.map(record => (
          <View key={record.recordId} className="record-item">
            <View className="record-header">
              <Text className="date">{record.date}</Text>
            </View>
            <View className="record-content">
              <Text className="time">{record.sleepTime} - {record.wakeTime}</Text>
              <Text className="duration">{record.duration.toFixed(1)} 小时</Text>
            </View>
          </View>
        ))}
        {sortedRecords.length === 0 && (
          <View className="empty">暂无睡眠记录</View>
        )}
      </View>
    );
  };

  const renderCleanRecords = () => {
    const sortedTasks = [...cleanTasks].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return (
      <View className="record-list">
        {sortedTasks.map(task => (
          <View key={task.date} className="record-item">
            <View className="record-header">
              <Text className="date">{task.date}</Text>
            </View>
            <View className="record-content">
              <Text className="clean-info">
                每日: {Object.values(task.daily).filter(Boolean).length}/{Object.keys(task.daily).length}
              </Text>
              <Text className="clean-info">
                本周: {Object.values(task.weekly).filter(Boolean).length}/{Object.keys(task.weekly).length}
              </Text>
            </View>
          </View>
        ))}
        {sortedTasks.length === 0 && (
          <View className="empty">暂无清洁记录</View>
        )}
      </View>
    );
  };

  return (
    <View className="records-page" data-theme={theme}>
      <View className="tabs">
        {TABS.map(tab => (
          <View
            key={tab.key}
            className={`tab ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            <Text>{tab.label}</Text>
          </View>
        ))}
      </View>

      <View className="content">
        {activeTab === 'diet' && renderDietRecords()}
        {activeTab === 'exercise' && renderExerciseRecords()}
        {activeTab === 'sleep' && renderSleepRecords()}
        {activeTab === 'clean' && renderCleanRecords()}
      </View>
    </View>
  );
}
