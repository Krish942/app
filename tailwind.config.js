


/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend:{ 
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        // 'roboto': ['Roboto', 'sans-serif'],
      },
      colors:{
        softPink: '#FADADD',       // light peach pink
        peachDark: '#F4A89C',
        skyBlue: '#BFDBFE'   // slightly darker peach pink
      },
    },
  },
  plugins: [],
}