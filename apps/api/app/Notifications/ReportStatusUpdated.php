<?php

namespace App\Notifications;

use App\Domain\Report\Models\Report; // <-- Kita butuh ini
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

// 'ShouldQueue' akan kita gunakan nanti di tahap 'Scalable'
class ReportStatusUpdated extends Notification implements ShouldQueue 
{
    use Queueable;

    // Kita akan menyimpan data laporan di sini
    protected $report;

    /**
     * Buat instance notifikasi baru.
     */
    public function __construct(Report $report)
    {
        $this->report = $report;
    }

    /**
     * Tentukan channel pengiriman (misal: 'mail', 'database', 'slack')
     */
    public function via(object $notifiable): array
    {
        return ['mail']; // Kita hanya akan kirim via email
    }

    /**
     * "Desain" pesan emailnya.
     */
    public function toMail(object $notifiable): MailMessage
    {
        $status = $this->report->status; // misal: "Diproses"
        $location = $this->report->location_address; // misal: "Jalan Mawar"

        // $notifiable di sini adalah si User
        $userName = $notifiable->name; 

        return (new MailMessage)
                    ->subject('[Anima Unity] Kabar Baik! Laporan Anda Statusnya Berubah Menjadi: ' . $status)
                    ->greeting('Halo, ' . $userName . '!')
                    ->line('Ada kabar baik untuk laporan Anda di lokasi: ' . $location . '.')
                    ->line('Status laporan Anda saat ini telah diperbarui oleh tim kami menjadi: ' . $status . '.')
                    ->line('Kami akan terus bekerja untuk menangani temuan Anda.')
                    ->action('Lihat Laporan Saya', route('home')) // Tombol untuk kembali ke dashboard user
                    ->line('Terima kasih atas kepedulian Anda terhadap hewan!');
    }
}
