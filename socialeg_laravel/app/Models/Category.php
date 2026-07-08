<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'color_code',
        'admin_title',
    ];

    public function analyses()
    {
        return $this->hasMany(Analysis::class);
    }

    public function resources()
    {
        return $this->hasMany(Resource::class);
    }
}
