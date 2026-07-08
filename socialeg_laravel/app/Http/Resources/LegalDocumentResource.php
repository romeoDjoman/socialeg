<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class LegalDocumentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'type' => $this->type,
            'title' => $this->title,
            'status' => $this->status,
            'officialSource' => $this->official_source,
            'promulgationDate' => $this->promulgation_date ? clone $this->promulgation_date : null,
            'lastRevisionDate' => $this->last_revision_date ? clone $this->last_revision_date : null,
            'description' => $this->description,
            'isPremium' => (bool) $this->is_premium,
            'domain' => new DomainResource($this->whenLoaded('domain')),
        ];
    }
}
