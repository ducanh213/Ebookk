/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#f9fafb',      /* Đổi thành xám rất sáng (gray-50) */
        darkCard: '#ffffff',    /* Đổi thành trắng tinh */
        burntOrange: '#cc5500',
        textMain: '#1f2937',    /* Chữ màu xám đen (gray-800) */
        textMuted: '#6b7280'    /* Chữ xám nhạt (gray-500) */
      }
    },
  },
  plugins: [],
}
