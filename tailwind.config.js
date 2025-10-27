/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Noto Sans SC', 'sans-serif'],
        mono: ['Courier New', 'monospace'],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        corporate: {
          ...require("daisyui/src/theming/themes")["corporate"],
          primary: "rgb(0, 82, 204)",
          "primary-content": "rgb(255, 255, 255)",
          secondary: "rgb(0, 166, 153)",
          "secondary-content": "rgb(255, 255, 255)",
          accent: "rgb(255, 122, 0)",
          "accent-content": "rgb(255, 255, 255)",
          "base-100": "rgb(255, 255, 255)",
          "base-200": "rgb(248, 249, 250)",
          "base-300": "rgb(233, 236, 239)",
          success: "rgb(40, 167, 69)",
          warning: "rgb(255, 193, 7)",
          error: "rgb(220, 53, 69)",
          info: "rgb(23, 162, 184)",
        },
      },
      "business",
    ],
    base: true,
    styled: true,
    utils: true,
  },
}

