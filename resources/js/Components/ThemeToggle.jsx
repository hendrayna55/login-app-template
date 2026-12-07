import { useTheme } from '@/Contexts/ThemeContext';

const positionClasses = {
    'top-left': 'left-4 top-4',
    'top-right': 'right-4 top-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
};

export default function ThemeToggle({ position = 'bottom-right' }) {
    const { theme, toggleTheme } = useTheme();
    const targetTheme = theme === 'light' ? 'dark' : 'light';
    const positionClassName = positionClasses[position];

    if (!positionClassName) {
        throw new Error(
            'ThemeToggle position must be top-left, top-right, bottom-left, or bottom-right.',
        );
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Beralih ke mode ${targetTheme === 'dark' ? 'gelap' : 'terang'}`}
            className={`fixed z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-blue-100 bg-white/95 text-slate-700 shadow-[0_8px_24px_rgba(27,74,145,0.16)] backdrop-blur transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-200 dark:focus:ring-offset-slate-950 ${positionClassName}`}
        >
            <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                {theme === 'light' ? (
                    <path d="M20.9 13.1A9 9 0 0 1 10.9 3.1a9 9 0 1 0 10 10Z" />
                ) : (
                    <>
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                    </>
                )}
            </svg>
        </button>
    );
}
