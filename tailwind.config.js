/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        // 品牌色
        ink: "#17212b",        // 主文字
        muted: "#66717d",      // 次要文字
        line: "#dce3e8",       // 分隔线
        paper: "#f7f5ef",      // 米白纸感底
        panel: "#ffffff",      // 卡片底
        green: {
          DEFAULT: "#176b5d",
          soft: "#e8f2ef",
        },
        coral: "#d9664f",      // 主 CTA
        amber: "#e6a83e",      // 预算/警示
        blue: "#377fa8",       // 标签/链接
        inkdeep: "#102832",    // 深色 band
      },
      fontFamily: {
        // 标题用衬线刊物感，正文用中文优化无衬线
        display: ['"Noto Serif SC"', '"Source Han Serif SC"', 'Georgia', 'serif'],
        sans: ['"PingFang SC"', '"Microsoft YaHei"', 'Inter', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        soft: "0 18px 50px rgba(23, 33, 43, 0.12)",
        card: "0 12px 32px rgba(23, 33, 43, 0.08)",
        chip: "0 8px 24px rgba(23, 33, 43, 0.06)",
      },
      borderRadius: {
        DEFAULT: "8px",
      },
      maxWidth: {
        content: "1180px",
      },
      screens: {
        // 小程序屏 / 小手机
        xs: "420px",
      },
    },
  },
  plugins: [],
};
