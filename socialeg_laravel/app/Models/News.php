<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class News extends Model
{
    /** @use HasFactory<\Database\Factories\NewsFactory> */
    use HasFactory;

    protected $fillable = [
        'title', 'excerpt', 'content', 'category', 'publish_date', 'image_path', 'color_hex', 'status'
    ];

    protected $casts = [
        'publish_date' => 'datetime',
    ];
}
