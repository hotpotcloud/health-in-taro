import { useEffect } from 'react';
import { useAppStore } from '../store';
import Taro from '@tarojs/taro';

// 应用主题到当前页面
const applyTheme = (theme: 'light' | 'dark') => {
  const backgroundColor = theme === 'light' ? '#F8F9FB' : '#1C1C1E';
  const navBarColor = theme === 'light' ? '#FFFFFF' : '#1C1C1E';
  const tabBarColor = theme === 'light' ? '#FFFFFF' : '#1C1C1E';
  
  // 设置窗口背景色
  Taro.setBackgroundColor({
    backgroundColor: backgroundColor,
    backgroundColorTop: backgroundColor,
    backgroundColorBottom: backgroundColor,
  });

  // 设置导航栏样式
  Taro.setNavigationBarColor({
    frontColor: theme === 'light' ? '#000000' : '#ffffff',
    backgroundColor: navBarColor,
  });

  // 设置 TabBar 样式（只在 TabBar 页面生效）
  const tabBarPages = [
    'pages/dashboard/index',
    'pages/records/index',
    'pages/weekplan/index',
    'pages/profile/index'
  ];
  
  // 获取当前页面路径
  const pages = Taro.getCurrentPages();
  if (pages.length > 0) {
    const currentPage = pages[pages.length - 1];
    const currentRoute = currentPage.route || '';
    
    // 只在 TabBar 页面设置 TabBar 样式
    if (tabBarPages.includes(currentRoute)) {
      Taro.setTabBarStyle({
        backgroundColor: tabBarColor,
        borderStyle: theme === 'light' ? 'black' : 'white',
        color: theme === 'light' ? '#999999' : '#8E8E93',
        selectedColor: theme === 'light' ? '#007AFF' : '#0A84FF',
      });
    }
  }

  // 在 H5 环境下设置 data-theme 属性
  if (process.env.TARO_ENV === 'h5') {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.style.backgroundColor = backgroundColor;
  }
};

export const useTheme = () => {
  const { userConfig, setUserConfig } = useAppStore();
  const theme = userConfig?.theme || 'light';

  useEffect(() => {
    // 每次主题改变或页面加载时应用主题
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setUserConfig({
      ...userConfig!,
      theme: newTheme,
    });
  };

  const setThemeMode = (mode: 'light' | 'dark') => {
    setUserConfig({
      ...userConfig!,
      theme: mode,
    });
  };

  return {
    theme,
    toggleTheme,
    setThemeMode,
    isDark: theme === 'dark',
  };
};
