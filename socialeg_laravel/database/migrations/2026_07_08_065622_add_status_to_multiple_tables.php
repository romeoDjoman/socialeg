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
        Schema::table('magazines', function (Blueprint $table) {
            $table->string('status')->default('PUBLISHED');
        });
        Schema::table('news', function (Blueprint $table) {
            $table->string('status')->default('PUBLISHED');
        });
        Schema::table('resources', function (Blueprint $table) {
            if (!Schema::hasColumn('resources', 'status')) {
                $table->string('status')->default('PUBLISHED');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('magazines', function (Blueprint $table) {
            $table->dropColumn('status');
        });
        Schema::table('news', function (Blueprint $table) {
            $table->dropColumn('status');
        });
        Schema::table('resources', function (Blueprint $table) {
            if (Schema::hasColumn('resources', 'status')) {
                $table->dropColumn('status');
            }
        });
    }
};
