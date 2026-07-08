<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Magazine extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'issue_number',
        'published_date',
        'cover_image_path',
        'pdf_file_path',
        'is_premium',
        'status',
    ];

    protected $casts = [
        'published_date' => 'date',
        'is_premium' => 'boolean',
    ];
}
