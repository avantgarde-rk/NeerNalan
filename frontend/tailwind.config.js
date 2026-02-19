/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                deepBlue: '#0A3D62',
                aqua: '#38BDF8',
                green: '#16A34A',
            },
        },
    },
    plugins: [],
}
