<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AnalysisResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'excerpt' => $this->excerpt,
            'content' => $this->content,
            'status' => $this->status,
            'publishedAt' => $this->published_at ? $this->published_at->toISOString() : null,
            'viewCount' => $this->view_count ?? 0,
            'readingTimeMinutes' => $this->reading_time_minutes ?? 0,
            'imageUrl' => $this->image_path ? asset('storage/' . $this->image_path) : null,
            'isPremium' => $this->is_premium,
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
