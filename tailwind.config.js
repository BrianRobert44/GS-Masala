/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'spice-red': '#8B0000', // Deep rich red
                'spice-saffron': '#FF9933', // Vibrant saffron
                'spice-turmeric': '#FFC300', // Bright turmeric
                'spice-dark': '#3E2723', // Dark espresso brown
                'spice-cream': '#FFF8E1', // Soft cream background
                'spice-accent': '#E65100', // Deep orange accent
            },
            fontFamily: {
                'sans': ['Inter', 'sans-serif'],
                'serif': ['Playfair Display', 'serif'], // Elegant serif for headings
            },
            backgroundImage: {
                'spice-texture': "url('https://www.transparenttextures.com/patterns/dust.png')",
            },
        },
    },
    plugins: [],
}
