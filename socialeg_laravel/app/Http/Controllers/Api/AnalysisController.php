<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Analysis;
use App\Http\Resources\AnalysisResource;
use Illuminate\Http\Request;

class AnalysisController extends Controller
{
    public function index(Request $request)
    {
        // Handle Strapi style pagination
        $page = $request->input('pagination.page', 1);
        if ($page > 1) {
            return response()->json(['data' => []]);
        }

        $query = Analysis::with(['category', 'expert'])
            ->where('status', 'PUBLISHED')
            ->orderBy('published_at', 'desc');

        if ($request->has('query')) {
            $searchTerm = $request->input('query');
            $query->where(function ($q) use ($searchTerm) {
                $q->where('title', 'ilike', '%' . $searchTerm . '%')
                  ->orWhere('content', 'ilike', '%' . $searchTerm . '%');
            });
        }

        return AnalysisResource::collection($query->get());
    }

    public function show(Analysis $analysis)
    {
        $analysis->load(['category', 'expert']);
        return new AnalysisResource($analysis);
    }
}
