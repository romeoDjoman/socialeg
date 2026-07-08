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
        Schema::table('domains', function (Blueprint $table) {
            $table->string('color')->nullable();
        });

        Schema::table('news', function (Blueprint $table) {
            $table->string('color_hex')->nullable();
        });

        Schema::table('legal_articles', function (Blueprint $table) {
            $table->text('excerpt')->nullable();
            $table->dateTime('effective_date')->nullable();
            $table->string('status')->default('PUBLISHED');
            $table->boolean('is_premium')->default(false);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('domains', function (Blueprint $table) {
            $table->dropColumn('color');
        });

        Schema::table('news', function (Blueprint $table) {
            $table->dropColumn('color_hex');
        });

        Schema::table('legal_articles', function (Blueprint $table) {
            $table->dropColumn(['excerpt', 'effective_date', 'status', 'is_premium']);
        });
    }
};
