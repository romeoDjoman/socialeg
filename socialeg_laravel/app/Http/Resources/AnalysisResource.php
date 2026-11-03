<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Str;

class AnalysisResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $user = $request->user('sanctum');
        $isUserPremium = $user && $user->isPremium();
        $isItemPremium = (bool) $this->is_premium;

        $canAccessContent = !$isItemPremium || $isUserPremium;

        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'excerpt' => $this->excerpt ?: Str::limit(strip_tags($this->content ?? ''), 240),
            'content' => $canAccessContent ? $this->content : null,
            'status' => $this->status,
            'publishedAt' => $this->published_at ? $this->published_at->toISOString() : null,
            'viewCount' => $this->view_count ?? 0,
            'readingTimeMinutes' => $this->reading_time_minutes ?? 0,
            'imageUrl' => $this->image_path ? asset('storage/' . $this->image_path) : null,
            'isPremium' => $isItemPremium,
            'isLocked' => !$canAccessContent,
            'lockReason' => !$canAccessContent ? 'PREMIUM_SUBSCRIPTION_REQUIRED' : null,
            'category' => $this->category ? [
                'id' => $this->category->id,
                'name' => $this->category->name,
                'slug' => $this->category->slug,
                'colorCode' => '#000000'
            ] : null,
            'expert' => $this->expert ? [
                'id' => $this->expert->id,
                'fullName' => $this->expert->full_name,
                'titleRole' => $this->expert->profession ?? 'Expert',
                'bio' => $this->expert->bio ?? '',
                'avatarUrl' => $this->expert->profile_picture ? asset('storage/' . $this->expert->profile_picture) : null,
            ] : null,
        ];
    }
}
