import { useState, useEffect } from "react";
import { View, Text, Input, Switch } from "@tarojs/components";
import { useLoad, showToast } from "@tarojs/taro";
import { useAppStore } from "../../store";
import { useI18n } from "../../hooks/useI18n";
import { useTheme } from "../../hooks/useTheme";
import type { UserConfig } from "../../types";
import "./index.scss";

export default function Profile() {
  const { userConfig, setUserConfig } = useAppStore();
  const { t, lang } = useI18n();
  const { theme, toggleTheme } = useTheme();

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [selectedLang, setSelectedLang] = useState<"zh" | "en" | "ja">("zh");
  const [notifications, setNotifications] = useState({
    wake: true,
    lunch: true,
    exercise: true,
    sleep: true,
  });

  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useLoad(() => {
    if (userConfig) {
      setHeight(userConfig.height.toString());
      setWeight(userConfig.weight.toString());
      setSelectedLang(userConfig.language || "zh");
      setNotifications(userConfig.notification);
    }
  });

  // 检测是否有变化
  useEffect(() => {
    if (!userConfig) return;

    const changed =
      height !== userConfig.height.toString() ||
      weight !== userConfig.weight.toString() ||
      selectedLang !== userConfig.language ||
      theme !== userConfig.theme ||
      JSON.stringify(notifications) !== JSON.stringify(userConfig.notification);

    setHasChanges(changed);
  }, [height, weight, selectedLang, theme, notifications, userConfig]);

  const handleSave = async () => {
    setIsSaving(true);

    const config: UserConfig = {
      userId: userConfig?.userId || "default_user",
      height: parseInt(height) || 170,
      weight: parseInt(weight) || 60,
      foodAvoid: userConfig?.foodAvoid || [],
      wakeTime: userConfig?.wakeTime || "07:00",
      sleepTime: userConfig?.sleepTime || "23:00",
      notification: notifications,
      theme,
      language: selectedLang,
    };

    setTimeout(() => {
      setUserConfig(config);
      setHasChanges(false);
      setIsSaving(false);
      showToast({
        title: t("profile.saveSuccess"),
        icon: "success",
        duration: 1500,
      });
    }, 300);
  };

  const handleLanguageChange = (newLang: "zh" | "en" | "ja") => {
    setSelectedLang(newLang);
  };

  const handleNotificationToggle = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleExport = () => {
    showToast({
      title: t("profile.exportInProgress"),
      icon: "none",
      duration: 2000,
    });
  };

  return (
    <View className={`profile-page theme-${theme}`} data-theme={theme}>
      {/* 头部信息 */}
      <View className="profile-header animate-fadeIn">
        <View className="avatar">
          <Text className="avatar-icon">👤</Text>
        </View>
        <Text className="user-name">{t("app.name")}</Text>
        <Text className="user-id">ID: {userConfig?.userId || "Guest"}</Text>
      </View>

      {/* 基本信息 */}
      <View className="section animate-slideUp delay-100">
        <View className="section-header">
          <Text className="section-icon">📊</Text>
          <Text className="section-title">{t("profile.basicInfo")}</Text>
        </View>
        <View className="card">
          <View className="form-row">
            <Text className="label">{t("profile.height")}</Text>
            <Input
              className="input"
              type="number"
              placeholder={t("profile.inputHeight")}
              value={height}
              onInput={(e) => setHeight(e.detail.value)}
            />
            <Text className="unit">cm</Text>
          </View>
          <View className="divider"></View>
          <View className="form-row">
            <Text className="label">{t("profile.weight")}</Text>
            <Input
              className="input"
              type="number"
              placeholder={t("profile.inputWeight")}
              value={weight}
              onInput={(e) => setWeight(e.detail.value)}
            />
            <Text className="unit">kg</Text>
          </View>
        </View>
      </View>

      {/* 外观设置 */}
      <View className="section animate-slideUp delay-200">
        <View className="section-header">
          <Text className="section-icon">🎨</Text>
          <Text className="section-title">{t("profile.theme")}</Text>
        </View>
        <View className="card">
          <View className="form-row">
            <View className="label-group">
              <Text className="label">{t("profile.darkMode")}</Text>
              <Text className="sublabel">
                {theme === "dark" ? "深色外观" : "浅色外观"}
              </Text>
            </View>
            <Switch
              checked={theme === "dark"}
              onChange={toggleTheme}
              color="var(--color-primary)"
            />
          </View>
        </View>
      </View>

      {/* 语言设置 */}
      <View className="section animate-slideUp delay-300">
        <View className="section-header">
          <Text className="section-icon">🌍</Text>
          <Text className="section-title">{t("profile.language")}</Text>
        </View>
        <View className="card">
          <View
            className={`language-row ${selectedLang === "zh" ? "active" : ""}`}
            onClick={() => handleLanguageChange("zh")}
          >
            <Text className="flag">🇨🇳</Text>
            <Text className="lang-name">中文</Text>
            {selectedLang === "zh" && <Text className="check">✓</Text>}
          </View>
          <View className="divider"></View>
          <View
            className={`language-row ${selectedLang === "en" ? "active" : ""}`}
            onClick={() => handleLanguageChange("en")}
          >
            <Text className="flag">🇺🇸</Text>
            <Text className="lang-name">English</Text>
            {selectedLang === "en" && <Text className="check">✓</Text>}
          </View>
          <View className="divider"></View>
          <View
            className={`language-row ${selectedLang === "ja" ? "active" : ""}`}
            onClick={() => handleLanguageChange("ja")}
          >
            <Text className="flag">🇯🇵</Text>
            <Text className="lang-name">日本語</Text>
            {selectedLang === "ja" && <Text className="check">✓</Text>}
          </View>
        </View>
      </View>

      {/* 通知设置 */}
      <View className="section animate-slideUp delay-400">
        <View className="section-header">
          <Text className="section-icon">🔔</Text>
          <Text className="section-title">{t("profile.notification")}</Text>
        </View>
        <View className="card">
          <View className="form-row">
            <Text className="label">{t("profile.wakeReminder")}</Text>
            <Switch
              checked={notifications.wake}
              onChange={() => handleNotificationToggle("wake")}
              color="var(--color-primary)"
            />
          </View>
          <View className="divider"></View>
          <View className="form-row">
            <Text className="label">{t("profile.lunchReminder")}</Text>
            <Switch
              checked={notifications.lunch}
              onChange={() => handleNotificationToggle("lunch")}
              color="var(--color-primary)"
            />
          </View>
          <View className="divider"></View>
          <View className="form-row">
            <Text className="label">{t("profile.exerciseReminder")}</Text>
            <Switch
              checked={notifications.exercise}
              onChange={() => handleNotificationToggle("exercise")}
              color="var(--color-primary)"
            />
          </View>
          <View className="divider"></View>
          <View className="form-row">
            <Text className="label">{t("profile.sleepReminder")}</Text>
            <Switch
              checked={notifications.sleep}
              onChange={() => handleNotificationToggle("sleep")}
              color="var(--color-primary)"
            />
          </View>
        </View>
      </View>

      {/* 数据管理 */}
      <View className="section animate-slideUp delay-500">
        <View className="section-header">
          <Text className="section-icon">💾</Text>
          <Text className="section-title">数据管理</Text>
        </View>
        <View className="card">
          <View className="action-row" onClick={handleExport}>
            <Text className="action-label">{t("profile.exportData")}</Text>
            <Text className="arrow">›</Text>
          </View>
        </View>
      </View>

      {/* 保存按钮 - 只在有变化时显示 */}
      {hasChanges && (
        <View className="save-button-container animate-slideUp">
          <View
            className={`save-button ${isSaving ? "saving" : ""}`}
            onClick={handleSave}
          >
            <Text className="save-text">
              {isSaving ? "保存中..." : t("profile.saveSettings")}
            </Text>
          </View>
        </View>
      )}

      {/* 底部间距 */}
      <View className="bottom-spacer"></View>
    </View>
  );
}
