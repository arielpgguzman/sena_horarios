<?php

namespace Database\Seeders;

use App\Models\Centro;
use Illuminate\Database\Seeder;

class CentroSeeder extends Seeder
{
    public function run(): void
    {
        Centro::create([
            'codigo' => 'CTMA',
            'nombre' => 'Centro de Tecnología y Manufactura',
            'direccion' => 'Calle 123 #45-67, Bogotá',
        ]);

        Centro::create([
            'codigo' => 'CDA',
            'nombre' => 'Centro de Desarrollo Agroindustrial',
            'direccion' => 'Km 5 Vía a Mosquera, Cundinamarca',
        ]);

        Centro::create([
            'codigo' => 'CSE',
            'nombre' => 'Centro de Servicios Empresariales',
            'direccion' => 'Av. Principal #78-90, Medellín',
        ]);

        Centro::create([
            'codigo' => 'CDPI',
            'nombre' => 'Centro de Diseño y Producción Industrial',
            'direccion' => 'Carrera 45 #12-34, Cali',
        ]);

        Centro::create([
            'codigo' => 'CTIC',
            'nombre' => 'Centro de Tecnologías de la Información y Comunicaciones',
            'direccion' => 'Diagonal 67 #89-12, Barranquilla',
        ]);
    }
}