<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\LegalArticle;
use App\Http\Resources\LegalArticleResource;
use Illuminate\Http\Request;

class LegalArticleController extends Controller
{
    public function index(Request $request)
    {
        $validated = $request->validate([
            'query' => 'nullable|string|max:255',
            'documentId' => 'nullable|integer',
            'nodeId' => 'nullable|integer',
            'size' => 'nullable|integer|min:1|max:5000',
        ]);

        $query = LegalArticle::query();

        if (!empty($validated['nodeId'])) {
            $query->where('document_node_id', $validated['nodeId']);
        }
        
        if (!empty($validated['documentId'])) {
            $query->where('legal_document_id', $validated['documentId']);
        }

        if (!empty($validated['query'])) {
            $searchTerm = $validated['query'];
            $query->where(function ($q) use ($searchTerm) {
                $q->where('title', 'ilike', '%' . $searchTerm . '%')
                  ->orWhere('content', 'ilike', '%' . $searchTerm . '%');
            });
        }

        return LegalArticleResource::collection($query->paginate($validated['size'] ?? 20));
    }

    public function show(LegalArticle $legalArticle)
    {
        return new LegalArticleResource($legalArticle);
    }
}
