<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\Facades\URL;

class VerifyEmail extends Notification
{
    use Queueable;

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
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
        // Generate signed URL untuk verifikasi
        $signedUrl = URL::temporarySignedRoute(
            'api.verification.verify',
            now()->addMinutes(60),
            [
                'id'   => $notifiable->getKey(),
                'hash' => sha1($notifiable->getEmailForVerification()),
            ]
        );

        // Mobile deep link URL
        // Format: animaunitymobile://verify-email?id=xxx&hash=xxx
        // Ini akan membuka mobile app untuk verifikasi
        $userId = $notifiable->getKey();
        $hash = sha1($notifiable->getEmailForVerification());
        $mobileUrl = "animaunitymobile://verify-email?id={$userId}&hash={$hash}";

        return (new MailMessage)
            ->subject('Verifikasi Email - AnimaUnity')
            ->greeting('Halo, ' . $notifiable->name . '!')
            ->line('Terima kasih telah mendaftar di AnimaUnity. Klik tombol di bawah untuk verifikasi email Anda.')
            ->action('Verifikasi Email', $mobileUrl)
            ->line('Link ini akan kedaluwarsa dalam 60 menit.')
            ->line('Jika Anda tidak meminta verifikasi ini, abaikan email ini.')
            ->salutation('Salam, Tim AnimaUnity');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            //
        ];
    }
}