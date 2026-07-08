<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Resource extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'type',
        'access_type',
        'price',
        'pages',
        'author',
        'downloads',
        'rating',
        'content',
        'publish_date',
        'category_id',
        'domain_id',
        'is_premium',
        'status',
    ];

    protected $casts = [
        'publish_date' => 'datetime',
        'is_premium' => 'boolean',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function readerDocument()
    {
        return $this->belongsTo(LegalDocument::class, 'reader_document_id');
    }

    public function domain()
    {
        return $this->belongsTo(Domain::class);
    }
}
