// interface IProps {

import { createContext, use, useEffect, useState } from "react";

import { getItem, setItem } from "@/lib/utils/localStorage";

type Theme = "light" | "dark" | "system"

interface IThemeContext {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

export const ThemeContext = createContext<IThemeContext>({
    theme: "light",
    setTheme: () => { },
});

type ThemeProviderProps = {
    children: React.ReactNode;
    defaultTheme?: Theme;
    storageKey?: string;
};


export const ThemeProvider = ({ children, defaultTheme = 'system', storageKey = 'theme' }: ThemeProviderProps) => {
    const [theme, setTheme] = useState<Theme>(getItem(storageKey) ?? defaultTheme);

    useEffect(() => {
        const root = window.document.documentElement;

        root.classList.remove("light", "dark");

        if (theme === "system") {
            const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
                .matches
                ? "dark"
                : "light";

            root.classList.add(systemTheme);
            setItem(storageKey, systemTheme);
            return;
        }

        root.classList.add(theme);
        setItem(storageKey, theme);
    }, [theme, storageKey]);

    return <ThemeContext value={{ theme, setTheme }}>{children}</ThemeContext>;
};

export function useTheme() {
    const context = use(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}