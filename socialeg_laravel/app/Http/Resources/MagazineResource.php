<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MagazineResource extends JsonResource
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
            'description' => $this->description,
            'issueNumber' => $this->issue_number,
            'publishedDate' => $this->published_date ? $this->published_date->toISOString() : null,
            'coverImageUrl' => $this->cover_image_path ? asset('storage/' . $this->cover_image_path) : null,
            'pdfFileUrl' => $this->pdf_file_path ? asset('storage/' . $this->pdf_file_path) : null,
            'isPremium' => $this->is_premium,
        ];
    }
}
