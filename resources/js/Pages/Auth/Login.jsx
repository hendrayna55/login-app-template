import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PasswordInput from '@/Components/PasswordInput';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { useAlert } from '@/Contexts/AlertContext';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useEffect } from 'react';

const inputClassName =
    '!block !w-full !rounded-xl !border-blue-100 !bg-blue-50/50 !px-4 !py-3 !text-sm !text-slate-900 !shadow-none placeholder:!text-slate-400 focus:!border-blue-500 focus:!ring-4 focus:!ring-blue-500/10 dark:!border-slate-700 dark:!bg-[#0d1d35] dark:!text-slate-100 dark:placeholder:!text-slate-500 dark:focus:!border-blue-400 dark:focus:!ring-blue-400/10';

const buttonClassName =
    '!w-full !justify-center !rounded-xl !bg-gradient-to-r !from-blue-600 !to-cyan-500 !px-5 !py-3.5 !text-sm !font-semibold !normal-case !tracking-normal !shadow-[0_10px_24px_rgba(37,99,235,0.24)] hover:!from-blue-700 hover:!to-cyan-600 focus:!ring-blue-400/50 dark:!from-blue-500 dark:!to-cyan-400 dark:!text-white';

export default function Login({ status, canResetPassword }) {
    const { showAlert } = useAlert();
    const { data, setData, post, processing, errors, reset } = useForm({
        login: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        if (status) {
            showAlert(status, { type: 'info', mode: 'toast' });
        }
    }, [status, showAlert]);

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Masuk" />

            <div className="mb-8">
                <h2 className="text-3xl font-semibold tracking-[-0.035em] text-slate-900 dark:text-white sm:text-[2.1rem]">
                    Selamat datang kembali.
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Masuk untuk melanjutkan aktivitas Anda.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <InputLabel
                        htmlFor="login"
                        value="Email atau username"
                        className="!text-sm !font-semibold !text-slate-700 dark:!text-slate-300"
                    />
                    <TextInput
                        id="login"
                        type="text"
                        name="login"
                        value={data.login}
                        className={`mt-2 ${inputClassName}`}
                        autoComplete="username"
                        placeholder="nama@email.com atau username"
                        aria-invalid={Boolean(errors.login)}
                        aria-describedby={errors.login ? 'login-error' : undefined}
                        onChange={(e) => setData('login', e.target.value)}
                    />
                    <InputError
                        id="login-error"
                        message={errors.login}
                        className="mt-2"
                    />
                </div>

                <div>
                    <div className="flex items-center justify-between gap-3">
                        <InputLabel
                            htmlFor="password"
                            value="Kata sandi"
                            className="!text-sm !font-semibold !text-slate-700 dark:!text-slate-300"
                        />
                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="rounded-md text-sm font-medium text-blue-700 transition hover:text-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-300 dark:hover:text-blue-200"
                            >
                                Lupa kata sandi?
                            </Link>
                        )}
                    </div>
                    <PasswordInput
                        id="password"
                        name="password"
                        value={data.password}
                        className={inputClassName}
                        wrapperClassName="mt-2"
                        autoComplete="current-password"
                        placeholder="Masukkan kata sandi"
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={
                            errors.password ? 'password-error' : undefined
                        }
                        onChange={(e) => setData('password', e.target.value)}
                    />
                    <InputError
                        id="password-error"
                        message={errors.password}
                        className="mt-2"
                    />
                </div>

                <div className="flex items-center pt-1">
                    <Checkbox
                        id="remember"
                        name="remember"
                        checked={data.remember}
                        className="!h-4 !w-4 !rounded !border-blue-200 !text-blue-600 focus:!ring-blue-500 dark:!border-slate-600 dark:!bg-slate-800 dark:focus:!ring-blue-400"
                        onChange={(e) =>
                            setData('remember', e.target.checked)
                        }
                    />
                    <label
                        htmlFor="remember"
                        className="ms-2 text-sm text-slate-600 dark:text-slate-400"
                    >
                        Ingat saya
                    </label>
                </div>

                <PrimaryButton
                    className={buttonClassName}
                    disabled={processing}
                >
                    {processing ? 'Sedang masuk...' : 'Masuk'}
                </PrimaryButton>
            </form>

            <div className="my-7 flex items-center gap-4 text-xs text-slate-400 dark:text-slate-500">
                <span className="h-px flex-1 bg-blue-100 dark:bg-slate-700" />
                <span>atau lanjutkan dengan</span>
                <span className="h-px flex-1 bg-blue-100 dark:bg-slate-700" />
            </div>

            <a
                href={route('socialite.redirect')}
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-blue-100 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-[0_4px_14px_rgba(24,62,120,0.05)] transition hover:border-blue-200 hover:bg-blue-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:focus-visible:ring-offset-slate-950"
            >
                <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    viewBox="0 0 48 48"
                >
                    <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                    />
                    <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.73 6C44.43 37.88 46.98 31.7 46.98 24.55Z"
                    />
                    <path
                        fill="#FBBC05"
                        d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19Z"
                    />
                    <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
                    />
                </svg>
                Lanjutkan dengan Google
            </a>

            <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
                Belum punya akun?{' '}
                <Link
                    href={route('register')}
                    className="font-semibold text-blue-700 hover:text-blue-900 focus:outline-none focus-visible:underline dark:text-blue-300 dark:hover:text-blue-200"
                >
                    Daftar sekarang
                </Link>
            </p>
        </GuestLayout>
    );
}
