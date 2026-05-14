<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TipoInstructor extends Model
{
    use HasFactory;

    protected $table = 'tipo_instructors';

    protected $fillable = [
        'nombre',
    ];

    public function instructores()
    {
        return $this->hasMany(Instructor::class);
    }
}