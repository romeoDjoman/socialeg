<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class LegalArticleResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'documentId' => $this->legal_document_id,
            'nodeId' => $this->document_node_id,
            'number' => $this->number,
            'title' => $this->title,
            'excerpt' => $this->excerpt,
            'content' => $this->content, // Will be raw HTML string from Filament RichEditor
            'effectiveDate' => $this->effective_date ? clone $this->effective_date : null,
            'tags' => $this->tags ?? [],
            'status' => $this->status,
            'isPremium' => (bool) $this->is_premium,
            'revisions' => [], // Add a relation later if needed
        ];
    }
}
