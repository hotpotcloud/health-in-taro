import { View, Text, Button } from "@tarojs/components";
import { useLoad, navigateTo } from "@tarojs/taro";
import { useAppStore } from "../../store";
import { useI18n } from "../../hooks/useI18n";
import { useTheme } from "../../hooks/useTheme";
import { formatDate } from "../../utils/date";
import "./index.scss";

export default function Dashboard() {
  const { schedules, dietRecords, exerciseRecords, cleanTasks } = useAppStore();
  const { t } = useI18n();
  const { theme } = useTheme();

  useLoad(() => {
    console.log("Dashboard loaded");
  });

  const today = formatDate();
  const todaySchedule = schedules.find((s) => s.date === today);
  const todayDiet = dietRecords.filter((r) => r.date === today);
  const todayExercise = exerciseRecords.filter((r) => r.date === today);
  const todayClean = cleanTasks.find((t) => t.date === today);

  // 计算完成度
  const calculateCompletion = () => {
    let total = 0;
    let completed = 0;

    if (todaySchedule?.schedule) {
      total += todaySchedule.schedule.length;
      completed += todaySchedule.schedule.filter((s) => s.finish).length;
    }

    total += 3; // 饮食3餐
    completed += Math.min(todayDiet?.length || 0, 3);

    total += 1; // 运动
    completed += (todayExercise?.length || 0) > 0 ? 1 : 0;

    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const completion = calculateCompletion();

  return (
    <View className={`dashboard theme-${theme}`} data-theme={theme}>
      <View className="header animate-fadeIn">
        <View className="date-section">
          <Text className="date">{today}</Text>
          <Text className="greeting">☀️ {t("home.completion")}</Text>
        </View>
      </View>

      <View className="completion-card animate-bounceIn delay-200">
        <View className="progress-ring">
          <View className="progress-circle-bg"></View>
          <View 
            className="progress-circle-fill"
            style={`transform: rotate(${completion * 3.6}deg)`}
          ></View>
          <View className="progress-content">
            <Text className="percentage">{completion}%</Text>
            <Text className="label">{t("home.completion")}</Text>
          </View>
        </View>
      </View>

      <View className="schedule-section animate-slideUp delay-300">
        <Text className="section-title">📅 {t("home.schedule")}</Text>
        <View className="schedule-list">
          {todaySchedule?.schedule.map((item, index) => (
            <View
              key={index}
              className={`schedule-item ${
                item.finish ? "finished" : ""
              } animate-slideLeft`}
              style={`animation-delay: ${400 + index * 50}ms`}
            >
              <View className="time-badge">
                <Text className="time">{item.time}</Text>
              </View>
              <Text className="event">{item.event}</Text>
              <View className={`check-icon ${item.finish ? "checked" : ""}`}>
                {item.finish ? "✓" : "○"}
              </View>
            </View>
          ))}
          {!todaySchedule && (
            <Text className="empty">{t("home.noSchedule")}</Text>
          )}
        </View>
      </View>

      <View className="action-buttons animate-slideUp delay-500">
        <Button
          className="action-btn diet"
          onClick={() => navigateTo({ url: "/pages/diet/index" })}
        >
          <Text className="icon">🍽️</Text>
          <Text className="text">{t("home.recordDiet")}</Text>
        </Button>
        <Button
          className="action-btn exercise"
          onClick={() => navigateTo({ url: "/pages/exercise/index" })}
        >
          <Text className="icon">💪</Text>
          <Text className="text">{t("home.exerciseCheck")}</Text>
        </Button>
        <Button
          className="action-btn clean"
          onClick={() => navigateTo({ url: "/pages/clean/index" })}
        >
          <Text className="icon">🧹</Text>
          <Text className="text">{t("home.cleanTask")}</Text>
        </Button>
      </View>

      <View className="summary animate-slideUp delay-600">
        <Text className="section-title">📊 {t("home.overview")}</Text>
        <View className="summary-cards">
          <View className="summary-card">
            <Text className="icon">🍽️</Text>
            <Text className="label">{t("home.diet")}</Text>
            <Text className="value">{todayDiet.length}/3</Text>
            <Text className="status">{t("home.recorded")}</Text>
          </View>
          <View className="summary-card">
            <Text className="icon">💪</Text>
            <Text className="label">{t("home.exercise")}</Text>
            <Text className="value">{todayExercise.length}</Text>
            <Text className="status">
              {todayExercise.length > 0
                ? t("home.completed")
                : t("home.notCompleted")}
            </Text>
          </View>
          <View className="summary-card">
            <Text className="icon">🧹</Text>
            <Text className="label">{t("home.clean")}</Text>
            <Text className="value">
              {todayClean
                ? `${Object.values(todayClean.daily).filter(Boolean).length}/${
                    Object.keys(todayClean.daily).length
                  }`
                : "0/0"}
            </Text>
            <Text className="status">{t("home.completed")}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
