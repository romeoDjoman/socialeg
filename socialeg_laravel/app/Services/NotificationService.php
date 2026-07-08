<?php

namespace App\Services;

use Kreait\Firebase\Messaging\CloudMessage;
use Kreait\Firebase\Messaging\Notification;
use App\Models\User;

class NotificationService
{
    public static function sendPushNotification($title, $body)
    {
        try {
            $messaging = app('firebase.messaging');
            
            // Get all unique FCM tokens
            $tokens = User::whereNotNull('fcm_token')->pluck('fcm_token')->toArray();
            
            if (empty($tokens)) {
                return;
            }

            $message = CloudMessage::new()
                ->withNotification(Notification::create($title, $body));

            // Send multicast message to all tokens
            $messaging->sendMulticast($message, $tokens);
            
        } catch (\Exception $e) {
            \Log::error('Firebase Push Notification Error: ' . $e->getMessage());
        }
    }
}
