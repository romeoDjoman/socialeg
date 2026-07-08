<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DocumentNode extends Model
{
    /** @use HasFactory<\Database\Factories\DocumentNodeFactory> */
    use HasFactory;

    protected $fillable = [
        'title', 'level_type', 'order_index', 'parent_id', 'legal_document_id'
    ];

    public function legalDocument()
    {
        return $this->belongsTo(LegalDocument::class);
    }

    public function parent()
    {
        return $this->belongsTo(DocumentNode::class, 'parent_id');
    }

    public function children()
    {
        return $this->hasMany(DocumentNode::class, 'parent_id');
    }

    public function articles()
    {
        return $this->hasMany(LegalArticle::class);
    }
}
