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

    public function requiresPremium(): bool
    {
        if ($this->is_premium) {
            return true;
        }

        if (!$this->legal_document_id) {
            return false;
        }

        $tenthArticleId = \Illuminate\Support\Facades\Cache::remember(
            "doc_{$this->legal_document_id}_tenth_article_id",
            3600,
            function () {
                return static::where('legal_document_id', $this->legal_document_id)
                    ->orderBy('id', 'asc')
                    ->skip(9)
                    ->take(1)
                    ->value('id');
            }
        );

        if ($tenthArticleId === null) {
            return false;
        }

        return $this->id > $tenthArticleId;
    }
}
