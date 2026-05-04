<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\URL;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Notifications\Messages\MailMessage;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void {
        
        $this->loadMigrationsFromSubdirectories();
        $this->proxy();
        $this->mailProvider();

    }
    
    protected function mailProvider(): void {
        
        VerifyEmail::toMailUsing(function (object $notifiable, string $url) { return (new MailMessage)
            ->subject('Verify Email Address')
            ->line('Click the button below to verify your email address.')
            ->action('Verify Email Address', $url);
        });
        
    }
    
    protected function proxy(): void {
        if ($this->app->environment('production') || request()->header('x-forwarded-proto') === 'https') {
            URL::forceScheme('https');
        }
    }
    
    protected function loadMigrationsFromSubdirectories(): void {
        
        $migrationPath = database_path('migrations');
        $directories = glob($migrationPath . '/*', GLOB_ONLYDIR);

        // Load migration utama (root)
        $this->loadMigrationsFrom([$migrationPath]);

        // Load sub-folder (vet, shelter, dll)
        foreach ($directories as $directory) {
            $this->loadMigrationsFrom([$directory]);
        }
        
    }
    
    
}
