/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      // 1. 色彩系统 (Color Palette)
      colors: {
        brand: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#60A5FA',
          500: '#3B82F6', // Primary
          600: '#2563EB',
          700: '#1D4ED8',
          900: '#1E3A8A',
        },
        slate: {
          900: '#0F172A', // Title
          700: '#334155', // Body
          500: '#64748B', // Caption
          300: '#CBD5E1', // Disabled
          100: '#F1F5F9', // Light Bg
        },
        vip: {
          gold: '#F59E0B',
          bg: '#FEF3C7',
        }
      },
      // 2. 字体排印 (Typography)
      fontFamily: {
        sans: [
          'PingFang SC',
          'HarmonyOS Sans',
          'MiSans',
          'Inter',
          'system-ui',
          'sans-serif'
        ],
      },
      // 3. 圆角系统 (Radius)
      borderRadius: {
        'card-sm': '12px',
        'card-md': '16px',
        'card-lg': '24px',
        'pill': '9999px',
      },
      // 4. 阴影系统 (Shadows)
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(59, 130, 246, 0.05)',
        'card': '0 10px 30px -10px rgba(59, 130, 246, 0.15)', // 核心蓝色弥散阴影
        'float': '0 20px 40px -10px rgba(59, 130, 246, 0.2)',
        'glow': '0 0 15px rgba(59, 130, 246, 0.5)',
      },
      // 5. 渐变背景 (Background Images)
      backgroundImage: {
        'page-gradient': 'linear-gradient(180deg, #E0F2FE 0%, #EFF6FF 100%)',
        'btn-gradient': 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)',
      }
    },
  },
  plugins: [],
}
