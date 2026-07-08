<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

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
    public function boot(): void
    {
        if (config('app.env') === 'production') {
            \Illuminate\Support\Facades\URL::forceScheme('https');
        }

        // Custom variables
        \App\Models\News::observe(\App\Observers\NewsObserver::class);
        \App\Models\Analysis::observe(\App\Observers\AnalysisObserver::class);
        \App\Models\Magazine::observe(\App\Observers\MagazineObserver::class);
    }
}
