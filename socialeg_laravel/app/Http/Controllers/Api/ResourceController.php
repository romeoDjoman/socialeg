<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Resource;
use App\Http\Resources\ResourceResource;
use Illuminate\Http\Request;

class ResourceController extends Controller
{
    public function index(Request $request)
    {
        // Handle Strapi style pagination
        $page = $request->input('pagination.page', 1);
        if ($page > 1) {
            return response()->json(['data' => []]);
        }

        // Handle category filter
        $query = Resource::with(['category', 'readerDocument', 'domain'])
            ->orderBy('created_at', 'desc');

        if ($request->has('filters.category.$eq')) {
            $categoryName = $request->input('filters.category.$eq');
            $query->whereHas('category', function($q) use ($categoryName) {
                $q->where('name', $categoryName);
            });
        }

        if ($request->has('query')) {
            $searchTerm = $request->input('query');
            $query->where(function ($q) use ($searchTerm) {
                $q->where('title', 'ilike', '%' . $searchTerm . '%')
                  ->orWhere('description', 'ilike', '%' . $searchTerm . '%');
            });
        }

        return ResourceResource::collection($query->get());
    }

    public function show(Resource $resource)
    {
        $resource->load(['category', 'readerDocument', 'domain']);
        return new ResourceResource($resource);
    }
}
