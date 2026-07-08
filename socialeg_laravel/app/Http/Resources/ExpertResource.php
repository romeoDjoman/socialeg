<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ExpertResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $avatarUrl = $this->avatar ? asset('storage/' . $this->avatar) : null;

        return [
            'id' => $this->id,
            'firstName' => $this->first_name,
            'lastName' => $this->last_name,
            'email' => $this->email,
            'phone' => $this->phone,
            'bio' => $this->bio,
            'avatar' => [
                'url' => $avatarUrl
            ],
            'domain' => new DomainResource($this->whenLoaded('domain')),
        ];
    }
}
