<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Domain extends Model
{
    /** @use HasFactory<\Database\Factories\DomainFactory> */
    use HasFactory;

    protected $fillable = ['name', 'slug', 'description', 'icon', 'color'];

    public function legalDocuments()
    {
        return $this->hasMany(LegalDocument::class);
    }

    public function resources()
    {
        return $this->hasMany(Resource::class);
    }
}
