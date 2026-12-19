import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./context/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { ink: "#17211d", muted: "#718078", brand: "#39785c", mint: "#e8f3ec", canvas: "#f6f8f6" }, boxShadow: { soft: "0 12px 35px rgba(25, 55, 39, .06)" } } },
  plugins: [],
};
export default config;
