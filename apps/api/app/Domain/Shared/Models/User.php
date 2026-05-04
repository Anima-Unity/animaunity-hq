<?php

namespace App\Domain\Shared\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Support\Facades\Storage;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use App\Domain\Report\Models\Report;
use App\Domain\Vet\Models\DoctorProfile;
use App\Domain\Vet\Models\DoctorSchedule;
use App\Domain\Shelter\Models\Shelter;
use App\Domain\Community\Models\Post;

use Laravel\Sanctum\HasApiTokens;


class User extends Authenticatable implements MustVerifyEmail
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasApiTokens, HasFactory, Notifiable, HasUuids;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];
    
      /**
       * Cek apakah user adalah seorang admin.
       */
    public function isAdmin(): bool
    {
      return $this->role === 'admin';
    }


    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
    
    /**
     * Laporan yang dibuat oleh user ini.
     */
    public function reports()
    {
        return $this->hasMany(Report::class, 'reported_by_user_id');
    }
    
    
        /**
      * Dapatkan URL foto profil user.
      * Menggunakan accessor agar bisa dipanggil seperti $user->profile_photo_url
      */

     /**
      * Dapatkan URL foto profil user.
      */
     public function getProfilePhotoUrlAttribute(): string
     {
         // Cek jika path ada DAN file fisiknya benar-benar ada di storage 'public'
         
         if ($this->profile_photo_path) { 
        // Menggunakan asset() dengan path relatif terhadap public/
        return asset('storage/' . $this->profile_photo_path); 
    }
     
         // Jika tidak ada foto custom ATAU file-nya hilang,
         // kembalikan URL default ke UI Avatars
         $name = urlencode($this->name); // Pastikan nama di-encode untuk URL
         $size = 128; // Ukuran avatar (bisa disesuaikan)
         // Gunakan warna Coral sebagai background, putih sebagai teks
         return "https://ui-avatars.com/api/?name={$name}&size={$size}&color=FFFFFF&background=FF6F61"; 
     }

    public function pets(): HasMany
    {
        // Nama foreign key ('user_id') dan local key ('id') biasanya otomatis terdeteksi,
        // tapi bisa ditambahkan jika perlu: return $this->hasMany(Pet::class, 'user_id', 'id');
        return $this->hasMany(Pet::class);
    }

    public function shelter(): HasOne
    {
        return $this->hasOne(Shelter::class);
    }
    
    /**
     * Mendapatkan semua postingan yang dibuat oleh user ini.
     */
    public function posts(): HasMany
    {
        return $this->hasMany(Post::class)->orderBy('created_at', 'desc');
    }

    /**
     * Mendapatkan semua balasan yang dibuat oleh user ini.
     */
    public function replies(): HasMany
    {
        return $this->hasMany(Reply::class)->orderBy('created_at', 'desc');
    }

     /**
     * Mendapatkan semua campaign yang dibuat oleh user ini.
     */
    public function campaigns(): HasMany
    {
        return $this->hasMany(Campaign::class)->orderBy('created_at', 'desc');
    }

    /**
     * Mendapatkan semua donasi yang dilakukan oleh user ini.
     */
    public function donations(): HasMany
    {
        return $this->hasMany(Donation::class)->orderBy('created_at', 'desc');
    }
    
    
    /**
     * Mendapatkan profil dokter yang dimiliki user ini (relasi 1:1).
     */
    public function doctorProfile(): HasOne
    {
        return $this->hasOne(DoctorProfile::class);
    }
    

    public function schedules(): HasMany // <--- HARUS HASMANY
    {
        return $this->hasMany(DoctorSchedule::class);
    }
 
    public function appointments(): HasMany
    {
        return $this->hasMany(Appointment::class);
    }
    
    public function adoptionApplications(): HasMany
    {
        return $this->hasMany(AdoptionApplication::class);
    }


}
