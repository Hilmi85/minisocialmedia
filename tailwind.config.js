import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/**/*.blade.php',
        './resources/**/*.js',
        './resources/**/*.vue',
    ],
    theme: {
        extend: {
            colors: {
                canvas: 'rgb(var(--canvas) / <alpha-value>)',
                surface: 'rgb(var(--surface) / <alpha-value>)',
                elevated: 'rgb(var(--elevated) / <alpha-value>)',
                ink: 'rgb(var(--ink) / <alpha-value>)',
                muted: 'rgb(var(--muted) / <alpha-value>)',
                line: 'rgb(var(--line) / <alpha-value>)',
                iris: {
                    DEFAULT: 'rgb(var(--iris) / <alpha-value>)',
                    soft: '#71d3d0',
                    deep: '#005e5d',
                },
                coral: {
                    DEFAULT: 'rgb(var(--coral) / <alpha-value>)',
                    soft: '#fea680',
                    deep: '#91482f',
                },
                mint: {
                    DEFAULT: 'rgb(var(--mint) / <alpha-value>)',
                    soft: '#72d8d5',
                    deep: '#006a69',
                },
                gold: {
                    DEFAULT: 'rgb(var(--gold) / <alpha-value>)',
                    soft: '#fff0a1',
                },
            },
            fontFamily: {
                sans: ['Inter', 'Figtree', ...defaultTheme.fontFamily.sans],
                display: ['Inter', 'Figtree', ...defaultTheme.fontFamily.sans],
            },
            opacity: Object.fromEntries(Array.from({ length: 101 }, (_, index) => [index, `${index / 100}`])),
            boxShadow: {
                soft: '0 1px 2px rgba(18, 18, 10, 0.03), 0 10px 30px -20px rgba(18, 18, 10, 0.16)',
                lift: '0 20px 45px -30px rgba(18, 18, 10, 0.24)',
                glow: '0 8px 22px -16px rgba(1, 171, 170, 0.42)',
                'glow-coral': '0 8px 20px -15px rgba(254, 166, 128, 0.36)',
                'inner-line': 'inset 0 1px 0 rgba(255,255,255,0.08)',
            },
            borderRadius: {
                '4xl': '2rem',
                '5xl': '2.75rem',
            },
            keyframes: {
                'fade-up': {
                    '0%': { opacity: '0', transform: 'translateY(14px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'fade-in': {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                'scale-in': {
                    '0%': { opacity: '0', transform: 'scale(.96)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                'slide-in-right': {
                    '0%': { opacity: '0', transform: 'translateX(24px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
                    '50%': { transform: 'translateY(-14px) rotate(1.5deg)' },
                },
                drift: {
                    '0%': { transform: 'translate3d(0, 0, 0) scale(1)' },
                    '50%': { transform: 'translate3d(4%, -3%, 0) scale(1.08)' },
                    '100%': { transform: 'translate3d(-3%, 4%, 0) scale(.96)' },
                },
                'pulse-soft': {
                    '0%, 100%': { opacity: '.55' },
                    '50%': { opacity: '1' },
                },
                shimmer: {
                    '100%': { transform: 'translateX(100%)' },
                },
                'heart-pop': {
                    '0%': { transform: 'scale(1)' },
                    '35%': { transform: 'scale(1.35) rotate(-8deg)' },
                    '70%': { transform: 'scale(.92) rotate(3deg)' },
                    '100%': { transform: 'scale(1)' },
                },
                'toast-in': {
                    '0%': { opacity: '0', transform: 'translateY(14px) scale(.96)' },
                    '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
                },
                'spin-slow': {
                    '100%': { transform: 'rotate(360deg)' },
                },
            },
            animation: {
                'fade-up': 'fade-up .55s cubic-bezier(.22,.68,.32,1) both',
                'fade-in': 'fade-in .4s ease both',
                'scale-in': 'scale-in .28s cubic-bezier(.22,.68,.32,1) both',
                'slide-in-right': 'slide-in-right .4s cubic-bezier(.22,.68,.32,1) both',
                float: 'float 9s ease-in-out infinite',
                drift: 'drift 22s ease-in-out infinite alternate',
                'pulse-soft': 'pulse-soft 3.4s ease-in-out infinite',
                shimmer: 'shimmer 1.8s infinite',
                'heart-pop': 'heart-pop .45s cubic-bezier(.22,.68,.32,1)',
                'toast-in': 'toast-in .32s cubic-bezier(.22,.68,.32,1) both',
                'spin-slow': 'spin-slow 1.1s linear infinite',
            },
        },
    },
    plugins: [],
};
