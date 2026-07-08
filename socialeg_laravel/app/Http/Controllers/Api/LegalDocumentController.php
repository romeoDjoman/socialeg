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
        $query = LegalDocument::with('domain')->orderBy('id');

        if ($request->has('domainSlug')) {
            $query->whereHas('domain', function ($q) use ($request) {
                $q->where('slug', $request->domainSlug);
            });
        }

        return LegalDocumentResource::collection($query->get());
    }

    public function show(LegalDocument $legalDocument)
    {
        return new LegalDocumentResource($legalDocument->load('domain'));
    }
}
