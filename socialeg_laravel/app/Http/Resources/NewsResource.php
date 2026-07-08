<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class NewsResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        // Strapi returns images as objects. For simplicity, we just return the full URL of the image.
        $imageUrl = $this->image_path ? asset('storage/' . $this->image_path) : null;
        
        return [
            'id' => $this->id,
            'title' => $this->title,
            'excerpt' => $this->excerpt,
            'content' => $this->content,
            'category' => $this->category,
            'imageUrl' => $imageUrl,
            'publishDate' => $this->publish_date,
            'colorHex' => $this->color_hex,
            'isPremium' => false,
        ];
    }
}
