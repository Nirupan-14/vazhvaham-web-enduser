import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'grid': '#EAEAE8',
        'bg-blue': '#1e3a8a',
        'green1': '#45B29D',
        'heading': '#254151',
        'red1': '#D55342',
        'yellow': '#F4C450',
        'grey': '#636362',
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      screens: {
        'sm1': '425px', // Custom breakpoint for 425px
      },
    },
  },
  plugins: [],
};

export default config;
