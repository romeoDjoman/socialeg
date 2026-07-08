<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Domain;
use App\Http\Resources\DomainResource;
use Illuminate\Http\Request;

class DomainController extends Controller
{
    public function index()
    {
        return DomainResource::collection(Domain::orderBy('name')->get());
    }

    public function show(Domain $domain)
    {
        return new DomainResource($domain);
    }
}
