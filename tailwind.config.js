/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class', // We will force dark mode by default but keep class strategy
    theme: {
        extend: {
            colors: {
                // New Palette
                navy: {
                    900: '#0a0e17', // Deepest background
                    800: '#111827', // Card background
                    700: '#1f2937', // Lighter card/border
                },
                primary: {
                    DEFAULT: '#6366f1', // Indigo-500 equivalent for primary actions
                    glow: '#818cf8',
                },
                accent: {
                    cyan: '#06b6d4',
                    emerald: '#10b981',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Poppins', 'sans-serif'],
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
                '4xl': '2rem',
            },
            boxShadow: {
                'glow': '0 0 20px rgba(99, 102, 241, 0.5)',
                'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
            },
            backgroundImage: {
                'dark-gradient': 'linear-gradient(135deg, #0f172a 0%, #0a0e17 100%)',
                'card-gradient': 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
            }
        },
    },
    plugins: [],
}
