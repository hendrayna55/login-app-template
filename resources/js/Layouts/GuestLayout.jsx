import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="auth-guest-layout relative isolate min-h-screen overflow-hidden bg-[#edf4ff] text-slate-900 dark:bg-[#07162d] dark:text-slate-100">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl dark:bg-blue-500/10"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-48 -right-24 h-[34rem] w-[34rem] rounded-full bg-sky-200/40 blur-3xl dark:bg-cyan-500/10"
            />

            <div className="relative mx-auto flex min-h-screen max-w-[1440px] items-center justify-center px-3 py-6 pb-24 sm:px-6 sm:py-10 sm:pb-24 lg:px-10 lg:py-12">
                <div className="grid w-full overflow-hidden rounded-[28px] border border-white/80 bg-white/80 shadow-[0_28px_90px_-40px_rgba(27,74,145,0.34)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/85 dark:shadow-[0_28px_90px_-40px_rgba(0,0,0,0.8)] lg:min-h-[690px] lg:grid-cols-[0.92fr_1.08fr]">
                    <aside className="relative hidden overflow-hidden bg-gradient-to-br from-[#2875e8] via-[#1856c8] to-[#103d98] px-10 py-11 text-white lg:flex lg:flex-col lg:justify-between xl:px-14 xl:py-12">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-32 top-[24%] h-[30rem] w-[30rem] rounded-full border border-white/15"
                        >
                            <div className="absolute inset-6 rounded-full border border-white/10" />
                            <div className="absolute inset-14 rounded-full border border-white/10 bg-[radial-gradient(circle_at_35%_28%,rgba(255,255,255,0.28),rgba(255,255,255,0.04)_48%,transparent_72%)] shadow-[inset_0_1px_24px_rgba(255,255,255,0.16)]" />
                        </div>

                        <Link
                            href="/"
                            className="relative inline-flex w-fit items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur">
                                <ApplicationLogo className="h-5 w-5 fill-current text-white" />
                            </span>
                            <span className="text-sm font-semibold tracking-wide">
                                Login App
                            </span>
                        </Link>

                        <div className="relative max-w-md py-12 xl:py-16">
                            <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur">
                                <svg
                                    aria-hidden="true"
                                    className="h-6 w-6"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M12 3 4.5 6v5.5c0 4.5 3.2 7.8 7.5 9.5 4.3-1.7 7.5-5 7.5-9.5V6L12 3Z" />
                                    <path d="m9 12 2 2 4-4" />
                                </svg>
                            </div>
                            <h1 className="max-w-sm text-4xl font-semibold leading-[1.12] tracking-[-0.035em] xl:text-[3.25rem]">
                                Lebih dekat ke hal yang sedang Anda kerjakan.
                            </h1>
                            <p className="mt-5 max-w-sm text-base leading-7 text-blue-50/85">
                                Masuk dengan email, username, atau akun Google.
                                Lanjutkan aktivitas Anda dari sini.
                            </p>
                        </div>

                        <p className="relative text-sm text-blue-100/80">
                            Profil dapat diatur setelah Anda masuk.
                        </p>
                    </aside>

                    <main className="flex items-center justify-center px-5 py-6 sm:px-10 sm:py-12 lg:px-12 lg:py-14 xl:px-16">
                        <div className="w-full max-w-[430px]">
                            <div className="mb-6 flex items-center gap-3 lg:hidden">
                                <Link
                                    href="/"
                                    className="inline-flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                                >
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-[0_8px_20px_rgba(37,99,235,0.24)]">
                                        <ApplicationLogo className="h-5 w-5 fill-current" />
                                    </span>
                                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                                        Login App
                                    </span>
                                </Link>
                            </div>
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
