# Laravel 12 Login App Template

Template aplikasi Laravel 12 dengan autentikasi siap pakai menggunakan Inertia.js dan React. Template ini menyediakan halaman login, registrasi, pemulihan kata sandi, verifikasi email, profil, login Google, serta context global untuk tema dan notifikasi.

## Fitur

- Login menggunakan email **atau** username.
- Registrasi menggunakan nama depan, nama belakang (opsional), username, email, dan password.
- Role tidak dapat dipilih saat registrasi; nilainya mengikuti default database (`4`).
- Login Google melalui Laravel Socialite. Email Google harus terverifikasi; akun yang belum ada akan dibuat otomatis tanpa password dan dihubungkan dengan akun Google.
- Verifikasi email, lupa/reset password, manajemen profil, dan logout.
- Email reset password dengan desain biru-putih, tautan aman yang kedaluwarsa, dan template HTML serta teks.
- Context global light/dark mode dengan pilihan yang tersimpan di browser.
- Context alert global untuk notifikasi toast maupun pop-up.
- Laravel 12, React 18, Inertia.js, Tailwind CSS, dan Vite.

## Kebutuhan

- PHP 8.2 atau lebih baru
- Composer
- Node.js dan npm
- Database yang didukung Laravel (konfigurasi awal menggunakan SQLite)

## Instalasi

1. Pasang dependency:

   ```sh
   composer install
   npm install
   ```

2. Salin `.env.example` menjadi `.env`, lalu isi konfigurasi aplikasi dan database. Buat application key:

   ```sh
   php artisan key:generate
   ```

3. Jalankan migrasi:

   ```sh
   php artisan migrate
   ```

4. Siapkan aset frontend:

   ```sh
   npm run build
   ```

5. Jalankan server Laravel:

   ```sh
   php artisan serve
   ```

   Untuk pengembangan frontend, jalankan `npm run dev` di terminal terpisah.

## Login Google

Buat OAuth 2.0 Client ID bertipe **Web application** di Google Cloud Console. Tambahkan URL callback berikut sebagai **Authorized redirect URI**:

```text
http://localhost:8000/auth/google/callback
```

Isi konfigurasi di `.env`:

```dotenv
GOOGLE_CLIENT_ID=client-id-dari-google
GOOGLE_CLIENT_SECRET=client-secret-dari-google
GOOGLE_CALLBACK="${APP_URL}/auth/google/callback"
```

Pastikan `APP_URL` sesuai host aplikasi. Pada production, gunakan URL HTTPS yang sama pada konfigurasi callback Google dan `GOOGLE_CALLBACK`. Login Google menghubungkan akun berdasarkan email Google yang terverifikasi. Jika belum ada akun dengan email tersebut, aplikasi membuat akun baru dengan password `null`; pengguna dapat membuat password nanti melalui fitur lupa password.

## Email reset password

Permintaan reset memakai notifikasi password bawaan Laravel, sehingga masa berlaku token, pembatasan permintaan, dan penyimpanan token tetap mengikuti konfigurasi `config/auth.php`. Email dikirim melalui mailer Laravel yang dipilih oleh `MAIL_MAILER` dan menggunakan alamat pengirim dari konfigurasi mail. Template HTML dan teks menggunakan tema biru-putih aplikasi.

Untuk Gmail SMTP, konfigurasi `.env` biasanya menggunakan:

```dotenv
MAIL_MAILER=smtp
MAIL_SCHEME=tls
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=alamat-gmail-anda
MAIL_PASSWORD=app-password-google
MAIL_FROM_ADDRESS=alamat-gmail-anda
MAIL_FROM_NAME="${APP_NAME}"
```

Gunakan **Google App Password**, bukan password login Google. Jangan menyimpan kredensial mail di source control. Jika konfigurasi Laravel sedang di-cache, jalankan `php artisan config:clear` setelah mengubah nilai mail di `.env`.

## Struktur data pengguna

Tabel `users` menggunakan kolom `first_name`, `last_name`, `username`, `role`, `email`, dan `password`. Kolom `role` memiliki default database `4`, jadi field tersebut sengaja tidak dikirim dari form registrasi. Nama tampilan `name` pada model merupakan gabungan nama depan dan belakang untuk kompatibilitas dengan komponen profil dan navigasi.

Tabel `socialites` menyimpan relasi akun Google dan token OAuth. Jangan membagikan token atau kredensial OAuth; simpan nilainya hanya di environment aplikasi.

## Menggunakan context tema

Semua halaman React dibungkus `ThemeProvider`. Gunakan `useTheme` dari komponen atau layout mana pun:

```jsx
import { useTheme } from '@/Contexts/ThemeContext';

function ThemeButton() {
    const { theme, setTheme, toggleTheme } = useTheme();

    return (
        <button type="button" onClick={toggleTheme}>
            Mode saat ini: {theme}
        </button>
    );
}
```

`theme` bernilai `light` atau `dark`; `setTheme('light')`, `setTheme('dark')`, dan `toggleTheme()` tersedia. Pilihan disimpan di `localStorage` dan kelas Tailwind `dark:` mengikuti pilihan tersebut.

Tombol tema global hanya menampilkan ikon dan secara default berada di kanan bawah. Ubah prop `position` pada `<ThemeToggle />` di `resources/js/app.jsx` untuk memindahkannya:

```jsx
<ThemeToggle position="top-left" />
```

Posisi yang tersedia: `top-left`, `top-right`, `bottom-left`, dan `bottom-right`.

Field kata sandi di halaman masuk, daftar, konfirmasi/reset kata sandi, dan profil memiliki tombol ikon untuk menampilkan atau menyembunyikan isinya.

## Menggunakan context alert

Semua halaman React juga berada di dalam `AlertProvider`. Panggil `showAlert` untuk menampilkan toast atau pop-up:

```jsx
import { useAlert } from '@/Contexts/AlertContext';

function SaveButton() {
    const { showAlert } = useAlert();

    const handleSave = () => {
        showAlert('Perubahan berhasil disimpan.', {
            type: 'success',
            mode: 'toast',
        });
    };

    return (
        <button type="button" onClick={handleSave}>
            Simpan
        </button>
    );
}
```

Pilihan `type`: `success`, `error`, `warning`, atau `info`. `mode: 'toast'` menampilkan notifikasi teks yang hilang otomatis; `mode: 'modal'` menampilkan pop-up yang ditutup pengguna. Opsi tambahan: `title` dan `duration` (milidetik untuk toast, default 5000). Hook juga menyediakan `dismissAlert(id)` dan `clearAlerts()`.

## Pengujian

Jalankan pengujian backend dengan:

```sh
php artisan test
```
