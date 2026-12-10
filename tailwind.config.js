/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            screens: {
                'nav-desktop': '1350px',
            },
            colors: {
                sasnaka: {
                    // The specific blue from sasnaka.org (approx #009FDF)
                    primary: '#009FDF',
                    dark: '#0081B5',
                    light: '#E0F5FF', // Very light blue for backgrounds
                },

                sky: {
                    1: '#3BA9E0',
                    2: '#1E78C8',
                    deep: '#0F5FA8',
                },
                coral: {
                    DEFAULT: '#FF8A65',
                    deep: '#FF6F47',
                },
                brand: {
                    ink: '#13243A',
                    navy: '#0F2A44',
                    slate: '#5A6B80',
                },
                page: '#EAEFF5',
                canvas: '#FFFFFF',
                error: '#D9492F',
                success: {
                    bg: '#E7F7EE',
                    fg: '#0C7A43',
                },
                badge: {
                    bg: 'rgba(255,178,90,.16)',
                    fg: '#B05E12',
                },

            },
            fontFamily: {
                sans: ['"Sinhala Sangam MN"', 'Inter', 'system-ui', 'sans-serif'],
                heading: ['"Sinhala Sangam MN"', 'var(--font-bricolage)', 'Bricolage Grotesque', 'serif'],
                body: ['"Sinhala Sangam MN"', 'var(--font-jakarta)', 'Plus Jakarta Sans', 'sans-serif'],
                sinhala: ['"Sinhala Sangam MN"', 'Noto Sans Sinhala', 'Iskoola Pota', 'sans-serif'],
            },
            fontSize: {
                'display-xl': [
                    'clamp(2rem, 5.4vw, 4.25rem)', // 32px -> 68px
                    { lineHeight: '1.02', letterSpacing: '-0.03em', fontWeight: '800' },
                ],
                'display-xl-sm': [
                    'clamp(2rem, 8vw, 3rem)', // 32px -> 48px
                    { lineHeight: '1.02', letterSpacing: '-0.03em', fontWeight: '800' },
                ],
                'display-lg': [
                    '1.625rem', // 26px
                    { lineHeight: 'normal', letterSpacing: '-0.02em', fontWeight: '800' },
                ],
                'display-md': [
                    '1.5rem', // 24px
                    { lineHeight: 'normal', letterSpacing: '-0.02em', fontWeight: '800' },
                ],
                title: [
                    '1.375rem', // 22px, body font (Plus Jakarta Sans), not heading font
                    { lineHeight: 'normal', letterSpacing: '-0.4px', fontWeight: '800' },
                ],
                body: ['1rem', { lineHeight: '1.6', fontWeight: '500' }], // 16px
                'body-sm': ['0.84375rem', { lineHeight: '1.55', fontWeight: '400' }], // 13.5px
                label: ['0.78125rem', { lineHeight: 'normal', fontWeight: '700' }], // 12.5px
                'input-text': ['0.90625rem', { lineHeight: 'normal', fontWeight: '400' }], // 14.5px
                caption: ['0.8125rem', { lineHeight: 'normal', fontWeight: '600' }], // 13px
                'error-text': ['0.78125rem', { lineHeight: 'normal', fontWeight: '600' }], // 12.5px
                'badge-tag': [
                    '0.6875rem', // 11px
                    { lineHeight: 'normal', letterSpacing: '1.2px', fontWeight: '700' },
                ],
                micro: ['0.71875rem', { lineHeight: 'normal', fontWeight: '500' }], // 11.5px
                // `button` is intentionally omitted here — its 14–16px size scales
                // with button size, not a single fixed token. Set per-component.
            },
            borderRadius: {
                pill: '999px',
                sm: '13px', // form inputs, low-emphasis containers
                lg: '26px', // modals, elevated containers
                // 'full' (circle) already exists natively in Tailwind
            },

            boxShadow: {
                'pill-sm': '0 10px 24px -10px rgba(15,36,58,.6)',
                'pill-sm-hover': '0 16px 30px -10px rgba(15,36,58,.7)',
                'pill-lg': '0 18px 38px -12px rgba(15,36,58,.6)',
                'pill-lg-hover': '0 24px 46px -12px rgba(15,36,58,.72)',
                field: '0 18px 44px -18px rgba(15,42,68,.45)', // reserved, not yet used
                proof: '0 8px 22px -12px rgba(15,42,68,.32)',
                modal: '0 40px 100px -28px rgba(15,42,68,.5)',
            },
            keyframes: {
                'soft-pulse': {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '.35' },
                },
                'modal-in': {
                    '0%': {
                        opacity: '0',
                        transform: 'translateY(16px) scale(.97)',
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'translateY(0) scale(1)',
                    },
                },
            },
            animation: {
                'soft-pulse': 'soft-pulse 2s ease-in-out infinite',
                'modal-in': 'modal-in 0.26s cubic-bezier(.2,.8,.2,1)',
            },
        },
    },
    plugins: [],
}