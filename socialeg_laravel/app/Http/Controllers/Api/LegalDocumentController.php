<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\LegalDocument;
use App\Http\Resources\LegalDocumentResource;
use Illuminate\Http\Request;

class LegalDocumentController extends Controller
{
    public function index(Request $request)
    {
        $validated = $request->validate([
            'query' => 'nullable|string|max:255',
            'domainSlug' => 'nullable|string|max:255',
        ]);

        $query = LegalDocument::with('domain')->orderBy('id');

        if (!empty($validated['domainSlug'])) {
            $query->whereHas('domain', function ($q) use ($validated) {
                $q->where('slug', $validated['domainSlug']);
            });
        }

        if (!empty($validated['query'])) {
            $searchTerm = $validated['query'];
            $query->where(function ($q) use ($searchTerm) {
                $q->where('title', 'ilike', '%' . $searchTerm . '%')
                  ->orWhere('description', 'ilike', '%' . $searchTerm . '%');
            });
        }

        return LegalDocumentResource::collection($query->get());
    }

    public function show(LegalDocument $legalDocument)
    {
        return new LegalDocumentResource($legalDocument->load('domain'));
    }
}
