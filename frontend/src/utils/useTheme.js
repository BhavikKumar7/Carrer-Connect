import { create } from 'zustand'

export const useThemeStore = create((set) => ({
    theme: localStorage.getItem("career-Connect-theme") || "winter",
    setTheme: (theme) => {
        localStorage.setItem("career-Connect-theme", theme);
        set({ theme })
    },
}))