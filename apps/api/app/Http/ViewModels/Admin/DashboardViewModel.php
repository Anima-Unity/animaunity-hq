<?php

namespace App\Http\ViewModels\Admin;

use App\Domain\Shared\Models\User;
use App\Domain\Shared\Models\Pet; // Pet biasanya domain Shelter
use App\Domain\Marketing\Models\Campaign;
use App\Domain\Report\Models\Report;
use App\Domain\Marketing\Models\Article;
use App\Domain\Community\Models\Post;
use App\Domain\Shelter\Models\AdoptionApplication;
use App\Domain\Vet\Models\Appointment;
use App\Domain\Vet\Models\DoctorProfile; // GANTI DoctorProfile jadi DoctorProfile
use App\Domain\Shelter\Models\Shelter;
use Carbon\Carbon;
use Spatie\Activitylog\Models\Activity;

class DashboardViewModel
{
    public function stats(): array
    {
        return [
            'quick_stats' => $this->quickStats(),
            'management' => $this->managementStats(),
            'content' => $this->contentStats(),
            'adoption' => $this->adoptionStats(),
            'appointment' => $this->appointmentStats(),
            'activities' => $this->recentActivities(),
        ];
    }

    private function quickStats(): array
    {
        return [
            'total_users' => User::where('role', 'user')->count(),
            'total_pets' => Pet::count(),
            'adoptable_pets' => Pet::where('status', 'adoptable')->count(),
            'active_campaigns' => Campaign::where('is_active', true)->count(),
            'pending_reports' => Report::where('status', 'new')->count(),
        ];
    }

    private function managementStats(): array
    {
        return [
            'pending_vets' => DoctorProfile::where('status', 'pending')->count(),
            'pending_shelters' => Shelter::where('status', 'pending')->count(),
        ];
    }

    private function contentStats(): array
    {
        return [
            'total_articles' => Article::count(),
            'total_campaigns' => Campaign::count(),
            'total_posts' => Post::count(),
        ];
    }

    private function adoptionStats(): array
    {
        return [
            'adopted_pets' => Pet::where('status', 'adopted')->count(),
            'pending_adoptions' => AdoptionApplication::where('status', 'pending')->count(),
        ];
    }

    private function appointmentStats(): array
    {
        $today = Carbon::today();

        return [
            'today' => Appointment::whereDate('appointment_date', $today)->count(),
            'upcoming' => Appointment::whereDate('appointment_date', '>', $today)
                ->where('status', 'pending')
                ->count(),
            'completed' => Appointment::where('status', 'completed')->count(),
            'active_vets' => DoctorProfile::where('status', 'approved')->count(),
        ];
    }

    private function recentActivities()
    {
        // Pastikan namespace di DB activity_log sudah diupdate ke Domain path
        return Activity::latest()->with(['causer', 'subject'])->take(5)->get();
    }
}
