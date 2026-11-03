<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Str;

class LegalArticleResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $user = $request->user('sanctum');
        $isUserPremium = $user && $user->isPremium();
        $isItemPremium = $this->requiresPremium();

        $canAccessContent = !$isItemPremium || $isUserPremium;

        return [
            'id' => $this->id,
            'documentId' => $this->legal_document_id,
            'nodeId' => $this->document_node_id,
            'number' => $this->number,
            'title' => $this->title,
            'excerpt' => $this->excerpt ?: Str::limit(strip_tags($this->content ?? ''), 220),
            'content' => $canAccessContent ? $this->content : null,
            'effectiveDate' => $this->effective_date ? clone $this->effective_date : null,
            'tags' => $this->tags ?? [],
            'status' => $this->status,
            'isPremium' => $isItemPremium,
            'isLocked' => !$canAccessContent,
            'lockReason' => !$canAccessContent ? 'PREMIUM_SUBSCRIPTION_REQUIRED' : null,
            'revisions' => [], // Add a relation later if needed
        ];
    }
}
