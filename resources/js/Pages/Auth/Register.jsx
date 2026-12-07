import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PasswordInput from '@/Components/PasswordInput';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

const inputClassName =
    '!block !w-full !rounded-xl !border-blue-100 !bg-blue-50/50 !px-4 !py-3 !text-sm !text-slate-900 !shadow-none placeholder:!text-slate-400 focus:!border-blue-500 focus:!ring-4 focus:!ring-blue-500/10 dark:!border-slate-700 dark:!bg-[#0d1d35] dark:!text-slate-100 dark:placeholder:!text-slate-500 dark:focus:!border-blue-400 dark:focus:!ring-blue-400/10';

const spacedInputClassName = `mt-2 ${inputClassName}`;

const buttonClassName =
    '!w-full !justify-center !rounded-xl !bg-gradient-to-r !from-blue-600 !to-cyan-500 !px-5 !py-3.5 !text-sm !font-semibold !normal-case !tracking-normal !shadow-[0_10px_24px_rgba(37,99,235,0.24)] hover:!from-blue-700 hover:!to-cyan-600 focus:!ring-blue-400/50 dark:!from-blue-500 dark:!to-cyan-400 dark:!text-white';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        first_name: '',
        last_name: '',
        username: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Daftar" />

            <div className="mb-6">
                <h2 className="text-3xl font-semibold tracking-[-0.035em] text-slate-900 dark:text-white sm:text-[2.1rem]">
                    Buat akun baru.
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Isi beberapa detail, lalu Anda siap memulai.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-3">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <InputLabel
                            htmlFor="first_name"
                            value="Nama depan"
                            className="!text-sm !font-semibold !text-slate-700 dark:!text-slate-300"
                        />
                        <TextInput
                            id="first_name"
                            name="first_name"
                            value={data.first_name}
                            className={spacedInputClassName}
                            autoComplete="given-name"
                            placeholder="Nama depan"
                            required
                            aria-invalid={Boolean(errors.first_name)}
                            aria-describedby={
                                errors.first_name ? 'first-name-error' : undefined
                            }
                            onChange={(e) =>
                                setData('first_name', e.target.value)
                            }
                        />
                        <InputError
                            id="first-name-error"
                            message={errors.first_name}
                            className="mt-2"
                        />
                    </div>

                    <div>
                        <InputLabel
                            htmlFor="last_name"
                            value="Nama belakang"
                            className="!text-sm !font-semibold !text-slate-700 dark:!text-slate-300"
                        />
                        <TextInput
                            id="last_name"
                            name="last_name"
                            value={data.last_name}
                            className={spacedInputClassName}
                            autoComplete="family-name"
                            placeholder="Nama belakang"
                            aria-invalid={Boolean(errors.last_name)}
                            aria-describedby={
                                errors.last_name ? 'last-name-error' : undefined
                            }
                            onChange={(e) =>
                                setData('last_name', e.target.value)
                            }
                        />
                        <InputError
                            id="last-name-error"
                            message={errors.last_name}
                            className="mt-2"
                        />
                    </div>
                </div>

                <div>
                    <InputLabel
                        htmlFor="username"
                        value="Username"
                        className="!text-sm !font-semibold !text-slate-700 dark:!text-slate-300"
                    />
                    <TextInput
                        id="username"
                        name="username"
                        value={data.username}
                        className={spacedInputClassName}
                        autoComplete="username"
                        placeholder="Pilih username"
                        required
                        aria-invalid={Boolean(errors.username)}
                        aria-describedby={
                            errors.username ? 'username-error' : undefined
                        }
                        onChange={(e) => setData('username', e.target.value)}
                    />
                    <InputError
                        id="username-error"
                        message={errors.username}
                        className="mt-2"
                    />
                </div>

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
                        className={spacedInputClassName}
                        autoComplete="email"
                        placeholder="nama@email.com"
                        required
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

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <InputLabel
                            htmlFor="password"
                            value="Kata sandi"
                            className="!text-sm !font-semibold !text-slate-700 dark:!text-slate-300"
                        />
                        <PasswordInput
                            id="password"
                            name="password"
                            value={data.password}
                            className={inputClassName}
                            wrapperClassName="mt-2"
                            autoComplete="new-password"
                            placeholder="Buat kata sandi"
                            required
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
                    <div>
                        <InputLabel
                            htmlFor="password_confirmation"
                            value="Ulangi kata sandi"
                            className="!text-sm !font-semibold !text-slate-700 dark:!text-slate-300"
                        />
                        <PasswordInput
                            id="password_confirmation"
                            name="password_confirmation"
                            value={data.password_confirmation}
                            className={inputClassName}
                            wrapperClassName="mt-2"
                            autoComplete="new-password"
                            placeholder="Ulangi kata sandi"
                            required
                            aria-invalid={Boolean(
                                errors.password_confirmation,
                            )}
                            aria-describedby={
                                errors.password_confirmation
                                    ? 'password-confirmation-error'
                                    : undefined
                            }
                            onChange={(e) =>
                                setData('password_confirmation', e.target.value)
                            }
                        />
                        <InputError
                            id="password-confirmation-error"
                            message={errors.password_confirmation}
                            className="mt-2"
                        />
                    </div>
                </div>

                <PrimaryButton
                    className={buttonClassName}
                    disabled={processing}
                >
                    {processing ? 'Sedang membuat akun...' : 'Buat akun'}
                </PrimaryButton>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500 dark:text-slate-400">
                Sudah punya akun?{' '}
                <Link
                    href={route('login')}
                    className="font-semibold text-blue-700 hover:text-blue-900 focus:outline-none focus-visible:underline dark:text-blue-300 dark:hover:text-blue-200"
                >
                    Masuk
                </Link>
            </p>
        </GuestLayout>
    );
}
