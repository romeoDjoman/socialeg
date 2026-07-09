<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DocumentNode;
use App\Http\Resources\DocumentNodeResource;
use Illuminate\Http\Request;

class DocumentNodeController extends Controller
{
    public function index(Request $request)
    {
        $documentId = $request->get('documentId', 'all');
        
        $nodes = \Illuminate\Support\Facades\Cache::remember("document_nodes_{$documentId}", 3600, function () use ($request) {
            $query = DocumentNode::with(['parent', 'legalDocument'])->orderBy('order_index', 'asc');

            if ($request->has('documentId')) {
                $query->where('legal_document_id', $request->documentId);
            }

            return $query->get();
        });

        return DocumentNodeResource::collection($nodes);
    }

    public function show(DocumentNode $documentNode)
    {
        return new DocumentNodeResource($documentNode->load(['parent', 'children', 'articles']));
    }
}
