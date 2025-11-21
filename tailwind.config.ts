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
        tally: {
          primary: "#003d82",
          secondary: "#0066cc",
          accent: "#ff9900",
          dark: "#001f3f",
          light: "#e6f2ff",
        },
      },
    },
  },
  plugins: [],
};
export default config;
