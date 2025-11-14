import { useState } from 'react';
import { View, Text, Button, Input } from '@tarojs/components';
import { useLoad, navigateBack, showToast } from '@tarojs/taro';
import { useAppStore } from '../../store';
import { useTheme } from '../../hooks/useTheme';
import { formatDate, formatDateTime, generateId } from '../../utils/date';
import type { ExerciseRecord } from '../../types';
import './index.scss';

const EXERCISE_TYPES = [
  { key: 'core', label: '核心训练', duration: 20 },
  { key: 'walk', label: '快走', duration: 30 },
  { key: 'hiit', label: 'HIIT', duration: 15 },
  { key: 'custom', label: '自定义运动', duration: 0 }
];

export default function Exercise() {
  const { addExerciseRecord } = useAppStore();
  const { theme } = useTheme();
  const [selectedType, setSelectedType] = useState<'core' | 'walk' | 'hiit' | 'custom'>('core');
  const [customName, setCustomName] = useState('');
  const [duration, setDuration] = useState('20');
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);

  useLoad(() => {
    console.log('Exercise page loaded');
  });

  const handleTypeSelect = (type: any) => {
    setSelectedType(type.key);
    if (type.key !== 'custom') {
      setDuration(type.duration.toString());
    }
  };

  const startTimer = () => {
    const minutes = parseInt(duration);
    if (!minutes || minutes <= 0) {
      showToast({ title: '请输入有效时长', icon: 'none' });
      return;
    }

    setRemainingTime(minutes * 60);
    setIsTimerRunning(true);
    
    // 简化版计时器（实际应用中需要使用 setInterval）
    showToast({ title: '开始计时', icon: 'success' });
  };

  const handleSave = () => {
    if (selectedType === 'custom' && !customName.trim()) {
      showToast({ title: '请输入运动名称', icon: 'none' });
      return;
    }

    const typeInfo = EXERCISE_TYPES.find(t => t.key === selectedType);
    const record: ExerciseRecord = {
      recordId: generateId(),
      date: formatDate(),
      type: selectedType,
      typeName: selectedType === 'custom' ? customName : (typeInfo?.label || ''),
      duration: parseInt(duration) || 0,
      createTime: formatDateTime()
    };

    addExerciseRecord(record);
    showToast({ title: '记录成功', icon: 'success' });
    
    setTimeout(() => {
      navigateBack();
    }, 1500);
  };

  return (
    <View className="exercise-page" data-theme={theme}>
      <View className="type-section">
        <Text className="section-title">选择运动类型</Text>
        <View className="type-list">
          {EXERCISE_TYPES.map(type => (
            <View
              key={type.key}
              className={`type-item ${selectedType === type.key ? 'active' : ''}`}
              onClick={() => handleTypeSelect(type)}
            >
              <Text className="type-name">{type.label}</Text>
              {type.duration > 0 && (
                <Text className="type-duration">{type.duration}分钟</Text>
              )}
            </View>
          ))}
        </View>
      </View>

      {selectedType === 'custom' && (
        <View className="custom-section">
          <Text className="section-title">自定义运动</Text>
          <Input
            className="input"
            placeholder="输入运动名称"
            value={customName}
            onInput={(e) => setCustomName(e.detail.value)}
          />
        </View>
      )}

      <View className="duration-section">
        <Text className="section-title">运动时长（分钟）</Text>
        <Input
          className="duration-input"
          type="number"
          placeholder="输入时长"
          value={duration}
          onInput={(e) => setDuration(e.detail.value)}
        />
      </View>

      <View className="timer-section">
        {!isTimerRunning ? (
          <Button className="start-btn" onClick={startTimer}>
            开始计时
          </Button>
        ) : (
          <View className="timer-display">
            <Text className="time">{Math.floor(remainingTime / 60)}:{(remainingTime % 60).toString().padStart(2, '0')}</Text>
            <Button className="stop-btn" onClick={() => setIsTimerRunning(false)}>
              结束
            </Button>
          </View>
        )}
      </View>

      <View className="bottom-actions">
        <Button className="save-btn" onClick={handleSave}>
          确认记录
        </Button>
      </View>
    </View>
  );
}
