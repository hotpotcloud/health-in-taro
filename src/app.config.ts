export default defineAppConfig({
  pages: [
    "pages/index/index",
    "pages/dashboard/index",
    "pages/diet/index",
    "pages/exercise/index",
    "pages/clean/index",
    "pages/records/index",
    "pages/weekplan/index",
    "pages/profile/index",
  ],
  window: {
    backgroundTextStyle: "light",
    navigationBarBackgroundColor: "#fff",
    navigationBarTitleText: "SoloLife",
    navigationBarTextStyle: "black",
  },
  tabBar: {
    color: "#999",
    selectedColor: "#1890ff",
    backgroundColor: "#fff",
    borderStyle: "black",
    list: [
      {
        pagePath: "pages/dashboard/index",
        text: "首页",
        iconPath: "assets/icons/home.png",
        selectedIconPath: "assets/icons/home-active.png",
      },
      {
        pagePath: "pages/records/index",
        text: "记录",
        iconPath: "assets/icons/record.png",
        selectedIconPath: "assets/icons/record-active.png",
      },
      {
        pagePath: "pages/weekplan/index",
        text: "周计划",
        iconPath: "assets/icons/plan.png",
        selectedIconPath: "assets/icons/plan-active.png",
      },
      {
        pagePath: "pages/profile/index",
        text: "我的",
        iconPath: "assets/icons/profile.png",
        selectedIconPath: "assets/icons/profile-active.png",
      },
    ],
  },
});
