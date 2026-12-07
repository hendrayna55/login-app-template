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
        Schema::create('sh_menu', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('path')->nullable();
            $table->string('icon')->default('faCircle');
            $table->boolean('is_pro')->default(0);
            $table->boolean('is_new')->default(0);

            $table->string('number')->nullable()->default(1); // Digunakan untuk sort prioritas
            $table->string('priority')->default(1); // Digunakan untuk sort prioritas

            $table->boolean('is_dropdown')->default(0);
            $table->boolean('is_main_menu')->default(1);
            $table->boolean('is_sub_menu')->default(0);

            $table->unsignedBigInteger('parent_sh_menu_id')->nullable();
            $table->foreign('parent_sh_menu_id')->references('id')->on('sh_menu')->onDelete('set null');

            $table->boolean('is_active')->default(1);
            $table->boolean('is_hidden')->default(0);

            $table->string('note')->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('created_by')->nullable();
            $table->foreign('created_by')->references('id')->on('users')->onDelete('set null');
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->foreign('updated_by')->references('id')->on('users')->onDelete('set null');
            $table->unsignedBigInteger('deleted_by')->nullable();
            $table->foreign('deleted_by')->references('id')->on('users')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sh_menu');
    }
};
