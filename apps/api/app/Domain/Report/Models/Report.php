<?php

namespace App\Domain\Report\Models;

use App\Domain\Shared\Models\User;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class Report extends Model
{
    use HasFactory, HasUuids, LogsActivity;
    
    /**
     * Tentukan event apa saja yang ingin dicatat.
     * (created, updated, deleted, restored, forceDeleted)
     */
    protected static $recordEvents = ['created', 'updated', 'deleted'];

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'location_address',
        'latitude',
        'longitude',
        'description',
        'photo_path',
        'reporter_name',
        'reporter_contact',
        'status', // <-- Ini penting untuk dilog
        'handled_by_user_id', // <-- Ini juga
        'reported_by_user_id',
    ];
    
    public function handler()
    {
        return $this->belongsTo(User::class, 'handled_by_user_id');
    }
    
    public function reporter()
    {
        return $this->belongsTo(User::class, 'reported_by_user_id');
    }
    
    /**
     * Konfigurasi untuk Activity Log.
     */
    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()

            // Kita ingin log jika 'status' atau 'handled_by_user_id' berubah
            ->logOnly(['status', 'handled_by_user_id']) // 
            
            // 3. Hanya catat jika ada *perubahan* pada atribut di logOnly
            ->logOnlyDirty() 
            
            // 4. Buat deskripsi log yang mudah dibaca
            ->setDescriptionForEvent(function(string $eventName) {
                
                // Terjemahkan event agar lebih rapi di UI
                $eventMap = [
                    'created' => 'created',
                    'updated' => 'updated',
                    'deleted' => 'deleted'
                ];
                $eventText = $eventMap[$eventName] ?? $eventName;
                
                // GANTI '{$this->title}' dengan '{$this->location_address}'
                return "Animal Findings Report in '{$this->location_address}' {$eventText}"; // <-- PERBAIKAN UTAMA
            });
    }
}