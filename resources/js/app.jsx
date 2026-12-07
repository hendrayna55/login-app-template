import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import AlertViewport from './Components/AlertViewport';
import ThemeToggle from './Components/ThemeToggle';
import { AlertProvider } from './Contexts/AlertContext';
import { ThemeProvider } from './Contexts/ThemeContext';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <AlertProvider>
                <ThemeProvider>
                    <>
                        <App {...props} />
                        <ThemeToggle />
                        <AlertViewport />
                    </>
                </ThemeProvider>
            </AlertProvider>,
        );
    },
    progress: {
        color: '#4B5563',
    },
});
