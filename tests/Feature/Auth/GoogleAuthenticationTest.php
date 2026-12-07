<?php

use App\Models\User;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\User as GoogleUser;

test('guests can start Google authentication', function () {
    $provider = Mockery::mock();
    $provider->shouldReceive('redirect')->once()->andReturn(redirect('/google'));

    Socialite::shouldReceive('driver')
        ->once()
        ->with('google')
        ->andReturn($provider);

    $this->get(route('socialite.redirect'))
        ->assertRedirect('/google');
});

test('Google authentication links to and signs in an existing user by verified email', function () {
    $user = User::factory()->unverified()->create();
    $googleUser = GoogleUser::fake([
        'id' => 'google-user-id',
        'email' => $user->email,
        'email_verified' => true,
    ]);

    $provider = Mockery::mock();
    $provider->shouldReceive('user')->once()->andReturn($googleUser);

    Socialite::shouldReceive('driver')
        ->once()
        ->with('google')
        ->andReturn($provider);

    $this->get(route('socialite.callback'))
        ->assertRedirect(route('dashboard', absolute: false));

    $this->assertAuthenticatedAs($user);
    $this->assertNotNull($user->fresh()->email_verified_at);
    $this->assertDatabaseHas('socialites', [
        'user_id' => $user->id,
        'provider_id' => 'google-user-id',
        'provider_name' => 'google',
    ]);
});

test('Google authentication creates and signs in a passwordless user for a new verified email', function () {
    User::factory()->create([
        'username' => 'new-google-user',
    ]);

    $googleUser = GoogleUser::fake([
        'id' => 'new-google-user-id',
        'name' => 'New Google User',
        'email' => 'new-google-user@example.com',
        'email_verified' => true,
    ]);

    $provider = Mockery::mock();
    $provider->shouldReceive('user')->once()->andReturn($googleUser);

    Socialite::shouldReceive('driver')
        ->once()
        ->with('google')
        ->andReturn($provider);

    $this->get(route('socialite.callback'))
        ->assertRedirect(route('dashboard', absolute: false));

    $user = User::query()->where('email', 'new-google-user@example.com')->firstOrFail();

    $this->assertAuthenticatedAs($user);
    $this->assertNull($user->password);
    $this->assertDatabaseHas('users', [
        'id' => $user->id,
        'username' => 'new-google-user-1',
        'first_name' => 'New',
        'last_name' => 'Google User',
        'role' => '4',
    ]);
    $this->assertDatabaseHas('socialites', [
        'user_id' => $user->id,
        'provider_id' => 'new-google-user-id',
        'provider_name' => 'google',
    ]);
});

test('Google authentication rejects unverified email addresses', function () {
    $user = User::factory()->create();
    $googleUser = GoogleUser::fake([
        'id' => 'google-user-id',
        'email' => $user->email,
        'email_verified' => false,
    ]);

    $provider = Mockery::mock();
    $provider->shouldReceive('user')->once()->andReturn($googleUser);

    Socialite::shouldReceive('driver')
        ->once()
        ->with('google')
        ->andReturn($provider);

    $this->get(route('socialite.callback'))
        ->assertRedirect(route('login'))
        ->assertSessionHas('status');

    $this->assertGuest();
});
