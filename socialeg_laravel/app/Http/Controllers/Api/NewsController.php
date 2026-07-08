<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\News;
use App\Http\Resources\NewsResource;
use Illuminate\Http\Request;

class NewsController extends Controller
{
    public function index(Request $request)
    {
        $query = News::orderBy('publish_date', 'desc');

        // Note: News currently doesn't have a domain_id relationship in the database schema.
        // If domain filtering is needed in the future, add domain_id to news table.

        if ($request->has('query')) {
            $searchTerm = $request->input('query');
            $query->where(function ($q) use ($searchTerm) {
                $q->where('title', 'ilike', '%' . $searchTerm . '%')
                  ->orWhere('content', 'ilike', '%' . $searchTerm . '%');
            });
        }

        return NewsResource::collection($query->get());
    }

    public function show(News $news)
    {
        return new NewsResource($news->load('domain'));
    }
}
