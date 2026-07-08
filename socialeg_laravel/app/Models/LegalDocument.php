<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LegalDocument extends Model
{
    /** @use HasFactory<\Database\Factories\LegalDocumentFactory> */
    use HasFactory;

    protected $fillable = [
        'title', 'type', 'official_source', 'promulgation_date', 'is_premium', 'domain_id'
    ];

    protected $casts = [
        'is_premium' => 'boolean',
        'promulgation_date' => 'date',
    ];

    public function domain()
    {
        return $this->belongsTo(Domain::class);
    }

    public function nodes()
    {
        return $this->hasMany(DocumentNode::class);
    }

    public function articles()
    {
        return $this->hasMany(LegalArticle::class);
    }
}
