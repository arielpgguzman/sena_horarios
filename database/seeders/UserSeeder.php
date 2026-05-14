<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Instructor;
use App\Models\Aprendiz;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Admin
        User::create([
            'name' => 'Admin SENA',
            'email' => 'admin@sena.edu.co',
            'password' => Hash::make('12345678'),
            'rol' => 'admin',
            'email_verified_at' => now(),
        ]);

        // Instructor Planta
        $user1 = User::create([
            'name' => 'Carlos Rodríguez',
            'email' => 'carlos@sena.edu.co',
            'password' => Hash::make('12345678'),
            'rol' => 'instructor',
            'email_verified_at' => now(),
        ]);
        Instructor::create([
            'user_id' => $user1->id,
            'tipo_instructor_id' => 1,
            'centro_id' => 1,
            'nombre' => 'Carlos',
            'apellido' => 'Rodríguez',
            'email' => 'carlos@sena.edu.co',
            'cedula' => '1234567890',
            'telefono' => '3001112233',
        ]);

        // Instructor Contratista
        $user2 = User::create([
            'name' => 'María López',
            'email' => 'maria@sena.edu.co',
            'password' => Hash::make('12345678'),
            'rol' => 'instructor',
            'email_verified_at' => now(),
        ]);
        Instructor::create([
            'user_id' => $user2->id,
            'tipo_instructor_id' => 2,
            'centro_id' => 2,
            'nombre' => 'María',
            'apellido' => 'López',
            'email' => 'maria@sena.edu.co',
            'cedula' => '0987654321',
            'telefono' => '3004445566',
        ]);

        // Aprendiz 1
        $user3 = User::create([
            'name' => 'Juan Pérez',
            'email' => 'juan@sena.edu.co',
            'password' => Hash::make('12345678'),
            'rol' => 'aprendiz',
            'email_verified_at' => now(),
        ]);
        Aprendiz::create([
            'user_id' => $user3->id,
            'centro_id' => 1,
            'codigo' => 'AP001',
            'nombre' => 'Juan',
            'apellido' => 'Pérez',
            'email' => 'juan@sena.edu.co',
        ]);

        // Aprendiz 2
        $user4 = User::create([
            'name' => 'Ana García',
            'email' => 'ana@sena.edu.co',
            'password' => Hash::make('12345678'),
            'rol' => 'aprendiz',
            'email_verified_at' => now(),
        ]);
        Aprendiz::create([
            'user_id' => $user4->id,
            'centro_id' => 2,
            'codigo' => 'AP002',
            'nombre' => 'Ana',
            'apellido' => 'García',
            'email' => 'ana@sena.edu.co',
        ]);
    }
}