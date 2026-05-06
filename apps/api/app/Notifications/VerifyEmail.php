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

        // Mobile deep link URL dengan semua parameter
        // Format: animaunitymobile://verify-email?id=xxx&hash=xxx&expires=xxx&signature=xxx
        $mobileUrl = "animaunitymobile://verify-email?id={$userId}&hash={$hash}&expires={$expires}&signature={$signature}";

        return (new MailMessage)
            ->subject('Verifikasi Email - AnimaUnity')
            ->greeting('Halo, ' . $notifiable->name . '!')
            ->line('Terima kasih telah mendaftar di AnimaUnity.')
            ->line('Klik tombol di bawah untuk verifikasi email Anda dan membuka aplikasi.')
            ->action('BUKA APLIKASI', $mobileUrl)
            ->line('Link ini akan kedaluwarsa dalam 60 menit.')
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