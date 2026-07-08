<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DocumentNodeResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'documentId' => $this->legal_document_id,
            'parentNodeId' => $this->parent_id,
            'levelType' => $this->level_type,
            'title' => $this->title,
            'slug' => $this->slug,
            'orderIndex' => $this->order_index,
            'parent' => new DocumentNodeResource($this->whenLoaded('parent')),
            'children' => DocumentNodeResource::collection($this->whenLoaded('children')),
            'articles' => LegalArticleResource::collection($this->whenLoaded('articles')),
        ];
    }
}
