<?php

namespace App\Observers;

use App\Models\Analysis;

class AnalysisObserver
{
    /**
     * Handle the Analysis "created" event.
     */
    public function created(Analysis $analysis): void
    {
        if ($analysis->status === 'PUBLISHED') {
            \App\Services\NotificationService::sendPushNotification(
                'Nouvelle Analyse : ' . $analysis->title,
                'Une nouvelle analyse est disponible sur Socialeg.'
            );
        }
    }

    /**
     * Handle the Analysis "updated" event.
     */
    public function updated(Analysis $analysis): void
    {
        if ($analysis->status === 'PUBLISHED' && $analysis->getOriginal('status') !== 'PUBLISHED') {
            \App\Services\NotificationService::sendPushNotification(
                'Nouvelle Analyse : ' . $analysis->title,
                'Une nouvelle analyse est disponible sur Socialeg.'
            );
        }
    }

    /**
     * Handle the Analysis "deleted" event.
     */
    public function deleted(Analysis $analysis): void
    {
        //
    }

    /**
     * Handle the Analysis "restored" event.
     */
    public function restored(Analysis $analysis): void
    {
        //
    }

    /**
     * Handle the Analysis "force deleted" event.
     */
    public function forceDeleted(Analysis $analysis): void
    {
        //
    }
}
