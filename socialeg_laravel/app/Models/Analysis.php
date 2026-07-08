<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Analysis extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'excerpt',
        'content',
        'image_path',
        'status',
        'published_at',
        'view_count',
        'reading_time_minutes',
        'expert_id',
        'category_id',
        'is_premium',
    ];

    protected $casts = [
        'published_at' => 'datetime',
        'is_premium' => 'boolean',
    ];

    public function expert()
    {
        return $this->belongsTo(Expert::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
