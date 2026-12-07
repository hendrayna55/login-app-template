import { createContext, useContext, useLayoutEffect, useState } from 'react';

const ThemeContext = createContext(null);
const THEME_STORAGE_KEY = 'theme';

function getInitialTheme() {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

    return savedTheme === 'dark' ? 'dark' : 'light';
}

export function ThemeProvider({ children }) {
    const [theme, setThemeState] = useState(getInitialTheme);

    useLayoutEffect(() => {
        const isDark = theme === 'dark';

        document.documentElement.classList.toggle('dark', isDark);
        document.documentElement.style.colorScheme = theme;
    }, [theme]);

    const setTheme = (nextTheme) => {
        if (nextTheme !== 'light' && nextTheme !== 'dark') {
            throw new Error('Theme must be either "light" or "dark".');
        }

        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        setThemeState(nextTheme);
    };

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (context === null) {
        throw new Error('useTheme must be used within a ThemeProvider.');
    }

    return context;
}
