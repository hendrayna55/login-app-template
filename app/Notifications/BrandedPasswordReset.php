<?php

namespace App\Notifications;

use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Notifications\Messages\MailMessage;

class BrandedPasswordReset extends ResetPassword
{
    protected function buildMailMessage($url): MailMessage
    {
        $data = [
            'appName' => config('app.name'),
            'resetUrl' => $url,
            'expirationMinutes' => config('auth.passwords.'.config('auth.defaults.passwords').'.expire'),
        ];

        return (new MailMessage)
            ->subject('Atur ulang kata sandi - '.$data['appName'])
            ->view('emails.password-reset', $data)
            ->text('emails.password-reset-text', $data);
    }
}
