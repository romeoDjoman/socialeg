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
        $query = LegalArticle::query();

        if ($request->has('nodeId')) {
            $query->where('document_node_id', $request->nodeId);
        }
        
        if ($request->has('documentId')) {
            $query->where('legal_document_id', $request->documentId);
        }

        if ($request->has('query')) {
            $searchTerm = $request->input('query');
            $query->where(function ($q) use ($searchTerm) {
                $q->where('title', 'ilike', '%' . $searchTerm . '%')
                  ->orWhere('content', 'ilike', '%' . $searchTerm . '%');
            });
        }

        // Keep it simple and return max 1000 items to avoid overloading
        return LegalArticleResource::collection($query->limit(1000)->get());
    }

    public function show(LegalArticle $legalArticle)
    {
        return new LegalArticleResource($legalArticle);
    }
}
