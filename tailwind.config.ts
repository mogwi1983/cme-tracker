import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Fredoka', 'cursive'],
        'body': ['Nunito', 'sans-serif'],
      },
      colors: {
        'rodriguez': {
          coral: '#FF6B6B',
          mint: '#4ECDC4',
          sunny: '#FFE66D',
          lavender: '#DDA0DD',
          sky: '#87CEEB',
          teal: '#2EC4B6',
        },
      },
    },
  },
  plugins: [],
}
export default config
