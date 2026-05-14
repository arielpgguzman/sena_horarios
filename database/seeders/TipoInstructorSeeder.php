<?php

namespace Database\Seeders;

use App\Models\TipoInstructor;
use Illuminate\Database\Seeder;

class TipoInstructorSeeder extends Seeder
{
    public function run(): void
    {
        TipoInstructor::create(['nombre' => 'Planta']);
        TipoInstructor::create(['nombre' => 'Contratista']);
    }
}
