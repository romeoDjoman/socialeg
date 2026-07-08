<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Magazine;
use App\Http\Resources\MagazineResource;
use Illuminate\Http\Request;

class MagazineController extends Controller
{
    public function index(Request $request)
    {
        $magazines = Magazine::orderBy('published_date', 'desc')->get();
        return MagazineResource::collection($magazines);
    }
}
