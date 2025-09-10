import { create } from "zustand";
import { DarkTheme, LightTheme } from "../Styles/Themes"

export const useThemeStore = create((set, get) => ({
    theme: "light",
    themeStyle: LightTheme,

    setTheme: () => {
        const { theme } = get();
        set({ theme: theme === "light" ? "dark" : "light" });
        set({ themeStyle: theme === "light" ? DarkTheme : LightTheme });
    }
}));
