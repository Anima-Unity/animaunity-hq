<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class VerifyEmail extends Notification
{
    use Queueable;

    /**
     * Get the notification's delivery channels.
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        // Generate parameters untuk verifikasi
        $userId = $notifiable->getKey();
        $hash = sha1($notifiable->getEmailForVerification());
        $expires = now()->addMinutes(60)->timestamp;
        
        // Generate HMAC signature untuk keamanan
        $signature = hash_hmac('sha256', $userId . $hash . $expires, config('app.key'));

        // Universal Link via ngrok (works on both iOS and Android)
        $appUrl = config('app.url'); // https://b0c0-118-137-136-25.ngrok-free.app
        $universalLink = "{$appUrl}/verify-email?id={$userId}&hash={$hash}&expires={$expires}&signature={$signature}";

        // Fallback ke custom scheme jika universal link tidak work
        $mobileScheme = "animaunitymobile://verify-email?id={$userId}&hash={$hash}&expires={$expires}&signature={$signature}";

        return (new MailMessage)
            ->subject('Verifikasi Email - AnimaUnity')
            ->greeting('Halo, ' . $notifiable->name . '!')
            ->line('Terima kasih telah mendaftar di AnimaUnity.')
            ->line('Klik tombol di bawah untuk verifikasi email Anda.')
            ->action('BUKA APLIKASI', $universalLink)
            ->line('Link ini akan kedaluwarsa dalam 60 menit.')
            ->line('Jika tidak bisa membuka aplikasi, coba klik link ini:')
            ->line($mobileScheme)
            ->line('Jika Anda tidak meminta verifikasi ini, abaikan email ini.')
            ->salutation('Salam, Tim AnimaUnity');
    }

    /**
     * Get the array representation of the notification.
     */
    public function toArray(object $notifiable): array
    {
        return [];
    }
}