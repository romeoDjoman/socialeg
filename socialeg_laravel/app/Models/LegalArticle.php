<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LegalArticle extends Model
{
    /** @use HasFactory<\Database\Factories\LegalArticleFactory> */
    use HasFactory;

    protected $fillable = [
        'number', 'title', 'content', 'document_node_id', 'legal_document_id',
        'excerpt', 'effective_date', 'status', 'is_premium'
    ];

    protected $casts = [
        'effective_date' => 'datetime',
        'is_premium' => 'boolean',
    ];

    public function documentNode()
    {
        return $this->belongsTo(DocumentNode::class);
    }

    public function legalDocument()
    {
        return $this->belongsTo(LegalDocument::class);
    }
}
