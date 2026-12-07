<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <title>Atur ulang kata sandi</title>
</head>
<body style="margin: 0; padding: 0; background-color: #edf4ff; color: #172033; font-family: Arial, Helvetica, sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #edf4ff;">
        <tr>
            <td align="center" style="padding: 36px 16px;">
                <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width: 100%; max-width: 600px; overflow: hidden; border: 1px solid #dce8f8; border-radius: 20px; background-color: #ffffff; box-shadow: 0 18px 50px rgba(27, 74, 145, 0.12);">
                    <tr>
                        <td style="height: 6px; background-color: #2563eb; background-image: linear-gradient(90deg, #2563eb, #22d3ee);"></td>
                    </tr>
                    <tr>
                        <td style="padding: 32px 40px 12px;">
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                <tr>
                                    <td align="center" width="42" height="42" style="width: 42px; height: 42px; border-radius: 12px; background-color: #2563eb; color: #ffffff; font-size: 15px; font-weight: 700; letter-spacing: 0.04em;">
                                        {{ strtoupper(substr($appName, 0, 1)) }}
                                    </td>
                                    <td style="padding-left: 12px; color: #19345d; font-size: 15px; font-weight: 700;">
                                        {{ $appName }}
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 24px 40px 40px;">
                            <p style="margin: 0 0 10px; color: #2563eb; font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;">
                                Keamanan akun
                            </p>
                            <h1 style="margin: 0 0 18px; color: #14213a; font-size: 28px; line-height: 1.25; letter-spacing: -0.03em;">
                                Atur ulang kata sandi
                            </h1>
                            <p style="margin: 0 0 14px; color: #334155; font-size: 15px; line-height: 1.7;">
                                Halo,
                            </p>
                            <p style="margin: 0 0 26px; color: #526179; font-size: 15px; line-height: 1.7;">
                                Kami menerima permintaan untuk mengatur ulang kata sandi akun Anda. Gunakan tombol di bawah untuk membuat kata sandi baru.
                            </p>
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                <tr>
                                    <td align="center" style="border-radius: 12px; background-color: #2563eb; background-image: linear-gradient(90deg, #2563eb, #0891b2); box-shadow: 0 8px 20px rgba(37, 99, 235, 0.22);">
                                        <a href="{{ $resetUrl }}" style="display: inline-block; padding: 14px 22px; border-radius: 12px; color: #ffffff; font-size: 14px; font-weight: 700; text-decoration: none;">
                                            Atur ulang kata sandi
                                        </a>
                                    </td>
                                </tr>
                            </table>
                            <p style="margin: 24px 0 0; color: #64748b; font-size: 13px; line-height: 1.7;">
                                Tautan ini hanya berlaku selama {{ $expirationMinutes }} menit dan hanya dapat digunakan satu kali.
                            </p>
                            <p style="margin: 20px 0 8px; color: #64748b; font-size: 13px; line-height: 1.7;">
                                Jika tombol tidak berfungsi, salin dan buka tautan berikut:
                            </p>
                            <p style="margin: 0; overflow-wrap: anywhere; color: #2563eb; font-size: 12px; line-height: 1.7;">
                                <a href="{{ $resetUrl }}" style="color: #2563eb; text-decoration: underline;">{{ $resetUrl }}</a>
                            </p>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top: 28px; border-top: 1px solid #e8eef7;">
                                <tr>
                                    <td style="padding-top: 20px; color: #64748b; font-size: 13px; line-height: 1.7;">
                                        Jika Anda tidak meminta perubahan ini, abaikan email ini. Kata sandi Anda tidak akan berubah.
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 18px 24px; background-color: #f7faff; color: #8492a8; font-size: 11px; line-height: 1.6;">
                            Email keamanan otomatis dari {{ $appName }}. Mohon jangan membalas email ini.
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
