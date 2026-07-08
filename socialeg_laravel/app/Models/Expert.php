<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Expert extends Model
{
    /** @use HasFactory<\Database\Factories\ExpertFactory> */
    use HasFactory;

    protected $fillable = [
        'full_name', 'profession', 'bio', 'profile_picture'
    ];

    public function analyses()
    {
        return $this->hasMany(Analysis::class);
    }
}
