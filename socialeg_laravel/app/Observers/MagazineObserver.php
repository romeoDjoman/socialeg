<?php

namespace App\Observers;

use App\Models\Magazine;

class MagazineObserver
{
    /**
     * Handle the Magazine "created" event.
     */
    public function created(Magazine $magazine): void
    {
        if ($magazine->status === 'PUBLISHED') {
            \App\Services\NotificationService::sendPushNotification(
                'Nouvelle Revue : ' . $magazine->title,
                'Une nouvelle revue vient d\'être publiée sur Socialeg.'
            );
        }
    }

    /**
     * Handle the Magazine "updated" event.
     */
    public function updated(Magazine $magazine): void
    {
        if ($magazine->status === 'PUBLISHED' && $magazine->getOriginal('status') !== 'PUBLISHED') {
            \App\Services\NotificationService::sendPushNotification(
                'Nouvelle Revue : ' . $magazine->title,
                'Une nouvelle revue vient d\'être publiée sur Socialeg.'
            );
        }
    }

    /**
     * Handle the Magazine "deleted" event.
     */
    public function deleted(Magazine $magazine): void
    {
        //
    }

    /**
     * Handle the Magazine "restored" event.
     */
    public function restored(Magazine $magazine): void
    {
        //
    }

    /**
     * Handle the Magazine "force deleted" event.
     */
    public function forceDeleted(Magazine $magazine): void
    {
        //
    }
}
