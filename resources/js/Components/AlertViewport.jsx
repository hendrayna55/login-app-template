import { useAlert } from '@/Contexts/AlertContext';

const alertStyles = {
    success:
        'border-green-200 bg-green-50 text-green-900 dark:border-green-800 dark:bg-green-950 dark:text-green-100',
    error: 'border-red-200 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100',
    warning:
        'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100',
    info: 'border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-100',
};

function AlertCard({ alert, onClose }) {
    const styles = alertStyles[alert.type] ?? alertStyles.info;

    return (
        <div
            className={`flex items-start gap-4 rounded-lg border p-4 shadow-lg ${styles}`}
            role={alert.type === 'error' ? 'alert' : 'status'}
        >
            <div className="min-w-0 flex-1">
                {alert.title && (
                    <h2 className="font-semibold">{alert.title}</h2>
                )}
                <p className="text-sm">{alert.message}</p>
            </div>
            <button
                type="button"
                onClick={onClose}
                aria-label="Tutup notifikasi"
                className="rounded p-1 text-current opacity-70 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-current"
            >
                <span aria-hidden="true">&times;</span>
            </button>
        </div>
    );
}

export default function AlertViewport() {
    const { alerts, dismissAlert } = useAlert();
    const toasts = alerts.filter((alert) => alert.mode === 'toast');
    const dialogs = alerts.filter((alert) => alert.mode === 'modal');
    const dialog = dialogs[dialogs.length - 1];

    return (
        <>
            <div
                className="pointer-events-none fixed right-4 top-4 z-[100] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-3"
                aria-live="polite"
            >
                {toasts.map((alert) => (
                    <div className="pointer-events-auto" key={alert.id}>
                        <AlertCard
                            alert={alert}
                            onClose={() => dismissAlert(alert.id)}
                        />
                    </div>
                ))}
            </div>

            {dialog && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-gray-950/50 p-4">
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby={
                            dialog.title ? `alert-title-${dialog.id}` : undefined
                        }
                        aria-label={dialog.title ? undefined : 'Notifikasi'}
                        className="w-full max-w-md"
                    >
                        <div
                            className={`rounded-lg border p-5 shadow-2xl ${alertStyles[dialog.type] ?? alertStyles.info}`}
                        >
                            {dialog.title && (
                                <h2
                                    id={`alert-title-${dialog.id}`}
                                    className="mb-2 font-semibold"
                                >
                                    {dialog.title}
                                </h2>
                            )}
                            <p className="text-sm">{dialog.message}</p>
                            <div className="mt-5 flex justify-end">
                                <button
                                    type="button"
                                    onClick={() => dismissAlert(dialog.id)}
                                    className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
                                >
                                    Tutup
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
