<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ResourceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $user = $request->user('sanctum');
        $isUserPremium = $user && $user->isPremium();
        $isItemPremium = (bool) $this->is_premium;

        $canAccessContent = !$isItemPremium || $isUserPremium;

        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'type' => $this->type,
            'accessType' => $this->access_type,
            'price' => $this->price,
            'pages' => $this->pages,
            'author' => $this->author,
            'downloads' => $this->downloads,
            'rating' => $this->rating,
            'content' => $canAccessContent ? $this->content : null,
            'publishDate' => $this->publish_date,
            'category' => $this->whenLoaded('category', function() {
                return $this->category->name;
            }),
            'isPremium' => $isItemPremium,
            'isLocked' => !$canAccessContent,
            'lockReason' => !$canAccessContent ? 'PREMIUM_SUBSCRIPTION_REQUIRED' : null,
        ];
    }
}
