import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';

const AlertContext = createContext(null);

export function AlertProvider({ children }) {
    const [alerts, setAlerts] = useState([]);
    const nextId = useRef(0);
    const timers = useRef(new Map());

    const dismissAlert = useCallback((id) => {
        const timer = timers.current.get(id);

        if (timers.current.has(id)) {
            window.clearTimeout(timer);
            timers.current.delete(id);
        }

        setAlerts((current) => current.filter((alert) => alert.id !== id));
    }, []);

    const showAlert = useCallback(
        (message, options = {}) => {
            if (typeof message !== 'string' || !message.trim()) {
                throw new TypeError('Alert message must be a non-empty string.');
            }

            if (!options || typeof options !== 'object') {
                throw new TypeError('Alert options must be an object.');
            }

            if (
                options.title !== undefined &&
                typeof options.title !== 'string'
            ) {
                throw new TypeError('Alert title must be a string.');
            }

            const id = ++nextId.current;
            const mode = options.mode ?? 'toast';
            const type = options.type ?? 'info';

            if (!['toast', 'modal'].includes(mode)) {
                throw new TypeError('Alert mode must be "toast" or "modal".');
            }

            if (!['success', 'error', 'warning', 'info'].includes(type)) {
                throw new TypeError(
                    'Alert type must be success, error, warning, or info.',
                );
            }

            if (
                options.duration !== undefined &&
                (!Number.isFinite(options.duration) || options.duration < 0)
            ) {
                throw new TypeError('Alert duration must be a non-negative number.');
            }

            const alert = {
                id,
                message,
                title: options.title,
                type,
                mode,
            };

            setAlerts((current) => [...current, alert]);

            if (mode === 'toast') {
                const timer = window.setTimeout(
                    () => dismissAlert(id),
                    options.duration ?? 5000,
                );
                timers.current.set(id, timer);
            }

            return id;
        },
        [dismissAlert],
    );

    const clearAlerts = useCallback(() => {
        timers.current.forEach((timer) => window.clearTimeout(timer));
        timers.current.clear();
        setAlerts([]);
    }, []);

    useEffect(
        () => () => {
            timers.current.forEach((timer) => window.clearTimeout(timer));
            timers.current.clear();
        },
        [],
    );

    return (
        <AlertContext.Provider
            value={{ alerts, showAlert, dismissAlert, clearAlerts }}
        >
            {children}
        </AlertContext.Provider>
    );
}

export function useAlert() {
    const context = useContext(AlertContext);

    if (context === null) {
        throw new Error('useAlert must be used within an AlertProvider.');
    }

    return context;
}
