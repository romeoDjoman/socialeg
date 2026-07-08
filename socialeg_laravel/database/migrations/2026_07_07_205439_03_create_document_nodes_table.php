<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('document_nodes', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('level_type');
            $table->integer('order_index')->default(0);
            $table->foreignId('parent_id')->nullable()->constrained('document_nodes')->cascadeOnDelete();
            $table->foreignId('legal_document_id')->constrained()->cascadeOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('document_nodes');
    }
};
