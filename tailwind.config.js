/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                sasnaka: {
                    // The specific blue from sasnaka.org (approx #009FDF)
                    primary: '#009FDF',
                    dark: '#0081B5',
                    light: '#E0F5FF', // Very light blue for backgrounds
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}