<?php

namespace App\Observers;

use App\Models\News;

class NewsObserver
{
    /**
     * Handle the News "created" event.
     */
    public function created(News $news): void
    {
        if ($news->status === 'PUBLISHED') {
            \App\Services\NotificationService::sendPushNotification(
                'Nouvelle Actualité : ' . $news->title,
                'Découvrez notre dernière actualité sur Socialeg.'
            );
        }
    }

    /**
     * Handle the News "updated" event.
     */
    public function updated(News $news): void
    {
        if ($news->status === 'PUBLISHED' && $news->getOriginal('status') !== 'PUBLISHED') {
            \App\Services\NotificationService::sendPushNotification(
                'Nouvelle Actualité : ' . $news->title,
                'Découvrez notre dernière actualité sur Socialeg.'
            );
        }
    }

    /**
     * Handle the News "deleted" event.
     */
    public function deleted(News $news): void
    {
        //
    }

    /**
     * Handle the News "restored" event.
     */
    public function restored(News $news): void
    {
        //
    }

    /**
     * Handle the News "force deleted" event.
     */
    public function forceDeleted(News $news): void
    {
        //
    }
}
