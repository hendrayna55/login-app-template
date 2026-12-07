<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Socialite as SocialAccount;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;

class SocialiteController extends Controller
{
    public function redirect(): RedirectResponse
    {
        return Socialite::driver('google')->redirect();
    }

    public function callback(): RedirectResponse
    {
        $googleUser = Socialite::driver('google')->user();
        $email = $googleUser->getEmail();

        if (! $email || ! ($googleUser->user['email_verified'] ?? false)) {
            return to_route('login')->with('status', 'Google tidak memberikan alamat email terverifikasi.');
        }

        $email = Str::lower($email);

        $socialAccount = SocialAccount::query()
            ->where('provider_name', 'google')
            ->where('provider_id', $googleUser->getId())
            ->first();

        $user = $socialAccount?->user ?? User::query()->where('email', $email)->first();

        if (! $user) {
            $displayName = trim((string) $googleUser->getName());
            $emailName = Str::before($email, '@');
            $baseUsername = Str::slug($emailName) ?: 'google-user';
            $username = $baseUsername;

            for ($suffix = 1; User::query()->where('username', $username)->exists(); $suffix++) {
                $username = $baseUsername.'-'.$suffix;
            }

            $user = User::create([
                'name' => $displayName !== '' ? $displayName : ($emailName ?: 'Google User'),
                'username' => $username,
                'email' => $email,
                'password' => null,
            ]);
        }

        if (! $socialAccount) {
            $user->socialites()->create([
                'provider_id' => (string) $googleUser->getId(),
                'provider_name' => 'google',
                'provider_token' => $googleUser->token,
                'provider_refresh_token' => $googleUser->refreshToken,
            ]);
        }

        if (! $user->email_verified_at) {
            $user->forceFill(['email_verified_at' => now()])->save();
        }

        Auth::login($user);
        request()->session()->regenerate();

        return redirect()->intended(route('dashboard', absolute: false));
    }
}
