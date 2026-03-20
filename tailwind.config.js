/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                blue: {
                    50: '#f0f4ff',
                    100: '#d9e2ff',
                    200: '#bccaff',
                    300: '#8fa8ff',
                    400: '#5c7aff',
                    500: '#334cff',
                    600: '#1d4ed8', // Target color
                    700: '#1d4ed8', // Target color
                    800: '#1a3eb3',
                    900: '#1b378f',
                    950: '#122055',
                },
            },
        },
    },
    darkMode: 'class',
    plugins: [],
}
