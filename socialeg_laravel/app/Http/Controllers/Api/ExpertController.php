<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Expert;
use App\Http\Resources\ExpertResource;
use Illuminate\Http\Request;

class ExpertController extends Controller
{
    public function index(Request $request)
    {
        $query = Expert::with('domain')->orderBy('last_name');

        if ($request->has('domainSlug')) {
            $query->whereHas('domain', function ($q) use ($request) {
                $q->where('slug', $request->domainSlug);
            });
        }

        return ExpertResource::collection($query->get());
    }

    public function show(Expert $expert)
    {
        return new ExpertResource($expert->load('domain'));
    }
}
