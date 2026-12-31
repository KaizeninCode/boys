import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        spartan: ['League Spartan', 'sans-serif'],
        marcellus: ['Marcellus', 'sans-serif'],
      },
      backgroundImage: {
        'hero': "url('/hero.jpg')",
        'contact': "url('/contact.jpg')",
        'about-1': "url('/about-1.jpg')",
        'about-2': "url('/about-2.jpg')",
        'mission-1': "url('/mission-1.jpg')",
        'mission-2': "url('/mission-2.jpg')",
        'gallery-1': "url('/1.jpeg')",
        'gallery-2': "url('/2.jpeg')",
        'gallery-3': "url('/3.jpeg')",
        'gallery-4': "url('/4.jpeg')",
        'gallery-5': "url('/5.jpeg')",
        'gallery-6': "url('/6.jpeg')",
        'gallery-7': "url('/7.jpeg')",
        'gallery-8': "url('/8.jpeg')",
        'gallery-9': "url('/9.jpeg')",
      }
    },
  },
  plugins: [],
} satisfies Config;
