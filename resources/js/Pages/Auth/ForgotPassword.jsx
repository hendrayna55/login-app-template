import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

const inputClassName =
    '!block !w-full !rounded-xl !border-blue-100 !bg-blue-50/50 !px-4 !py-3 !text-sm !text-slate-900 !shadow-none placeholder:!text-slate-400 focus:!border-blue-500 focus:!ring-4 focus:!ring-blue-500/10 dark:!border-slate-700 dark:!bg-[#0d1d35] dark:!text-slate-100 dark:placeholder:!text-slate-500 dark:focus:!border-blue-400 dark:focus:!ring-blue-400/10';

const buttonClassName =
    '!w-full !justify-center !rounded-xl !bg-gradient-to-r !from-blue-600 !to-cyan-500 !px-5 !py-3.5 !text-sm !font-semibold !normal-case !tracking-normal !shadow-[0_10px_24px_rgba(37,99,235,0.24)] hover:!from-blue-700 hover:!to-cyan-600 focus:!ring-blue-400/50 dark:!from-blue-500 dark:!to-cyan-400 dark:!text-white';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Atur ulang kata sandi" />

            <div className="mb-7">
                <h2 className="text-3xl font-semibold tracking-[-0.035em] text-slate-900 dark:text-white sm:text-[2.1rem]">
                    Atur ulang kata sandi.
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Masukkan alamat email akun Anda. Kami akan mengirimkan
                    tautan untuk membuat kata sandi baru.
                </p>
            </div>

            {status && (
                <div
                    role="status"
                    className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200"
                >
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <InputLabel
                        htmlFor="email"
                        value="Email"
                        className="!text-sm !font-semibold !text-slate-700 dark:!text-slate-300"
                    />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className={`mt-2 ${inputClassName}`}
                        autoComplete="email"
                        placeholder="nama@email.com"
                        required
                        isFocused
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError
                        id="email-error"
                        message={errors.email}
                        className="mt-2"
                    />
                </div>

                <PrimaryButton
                    className={buttonClassName}
                    disabled={processing}
                >
                    {processing ? 'Mengirim tautan...' : 'Kirim tautan reset'}
                </PrimaryButton>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500 dark:text-slate-400">
                Ingat kata sandi Anda?{' '}
                <Link
                    href={route('login')}
                    className="font-semibold text-blue-700 hover:text-blue-900 focus:outline-none focus-visible:underline dark:text-blue-300 dark:hover:text-blue-200"
                >
                    Kembali ke login
                </Link>
            </p>
        </GuestLayout>
    );
}
