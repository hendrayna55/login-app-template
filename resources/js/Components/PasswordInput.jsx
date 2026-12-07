import TextInput from '@/Components/TextInput';
import { forwardRef, useState } from 'react';

export default forwardRef(function PasswordInput(
    { className = '', wrapperClassName = '', ...props },
    ref,
) {
    const [isVisible, setIsVisible] = useState(false);
    const toggleLabel = isVisible
        ? 'Sembunyikan kata sandi'
        : 'Tampilkan kata sandi';

    return (
        <div className={`relative ${wrapperClassName}`}>
            <TextInput
                {...props}
                ref={ref}
                type={isVisible ? 'text' : 'password'}
                className={`!pr-12 ${className}`}
            />
            <button
                type="button"
                onClick={() => setIsVisible((visible) => !visible)}
                aria-label={toggleLabel}
                aria-pressed={isVisible}
                title={toggleLabel}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 transition hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-500 dark:hover:text-blue-300"
            >
                <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    {isVisible ? (
                        <>
                            <path d="m3 3 18 18" />
                            <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                            <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a14.8 14.8 0 0 1-3.1 3.8" />
                            <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10.5 10.5 0 0 0 4-.8" />
                        </>
                    ) : (
                        <>
                            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                            <circle cx="12" cy="12" r="3" />
                        </>
                    )}
                </svg>
            </button>
        </div>
    );
});
