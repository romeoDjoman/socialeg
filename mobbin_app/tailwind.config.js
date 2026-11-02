/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'background-primary': '#ffffff',
        'background-secondary': 'rgba(64, 64, 64, 0.06)',
        'background-tertiary': 'rgba(64, 64, 64, 0.08)',
        'background-tertiary-hover': 'rgba(64, 64, 64, 0.12)',
        'background-inverse': '#141414',
        'background-inverse-hover': '#262626',
        'text-primary': '#141414',
        'text-secondary': '#707070',
        'text-tertiary': '#878787',
        'text-muted': '#adadad',
        'text-inverse': '#ffffff',
        'border-primary': 'rgba(64, 64, 64, 0.08)',
        'border-secondary': 'rgba(64, 64, 64, 0.12)',
        'border-secondary-hover': 'rgba(20, 20, 20, 0.4)',
      },
      borderRadius: {
        '8': '8px',
        '12': '12px',
        '16': '16px',
        '20': '20px',
        '24': '24px',
        '32': '32px',
      },
      fontSize: {
        'showcase': ['80px', { lineHeight: '80px', letterSpacing: '-0.6px', fontWeight: '652' }],
        'spotlight': ['56px', { lineHeight: '60px', letterSpacing: '-0.5px', fontWeight: '652' }],
        'title-1': ['40px', { lineHeight: '48px', letterSpacing: '-0.4px', fontWeight: '652' }],
        'title-2': ['28px', { lineHeight: '36px', letterSpacing: '-0.3px', fontWeight: '652' }],
        'title-3': ['22px', { lineHeight: '28px', letterSpacing: '-0.2px', fontWeight: '652' }],
        'feature': ['18px', { lineHeight: '28px', letterSpacing: 'normal', fontWeight: '400' }],
        'body-bold': ['14px', { lineHeight: '20px', letterSpacing: '-0.1px', fontWeight: '600' }],
        'body': ['14px', { lineHeight: '20px', letterSpacing: 'normal', fontWeight: '400' }],
        'caption-bold': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '600' }],
        'caption': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '400' }],
      },
      fontFamily: {
        sans: ['saans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'segmented-thumb': '0px 1px 2px 0px rgba(0, 0, 0, 0.04)',
        'dropdown': '0px 8px 32px 0px rgba(0, 0, 0, 0.12), 0px 2px 6px 0px rgba(0, 0, 0, 0.04)',
        'modal': '0px 20px 48px 0px rgba(0, 0, 0, 0.18)',
      },
    },
  },
  plugins: [],
}

