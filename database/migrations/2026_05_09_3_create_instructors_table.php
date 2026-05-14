<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('instructores', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('centro_id')->nullable()->constrained('centros')->onDelete('set null');
            $table->foreignId('tipo_instructor_id')->nullable()->constrained('tipo_instructors')->onDelete('set null');
            $table->string('nombre', 45);
            $table->string('apellido', 45)->nullable();
            $table->string('email', 45)->unique();
            $table->string('cedula', 12)->unique()->nullable();
            $table->string('telefono', 20)->nullable();
            $table->string('direccion', 150)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('instructores');
    }
};