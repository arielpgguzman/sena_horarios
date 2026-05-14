<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Instructor extends Model
{
    use HasFactory;
    
    protected $table = 'instructores';
    
    protected $fillable = [
        'user_id',
        'centro_id',
        'tipo_instructor_id',
        'nombre',
        'apellido',
        'email',
        'cedula',
        'telefono',
        'direccion',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function centro()
    {
        return $this->belongsTo(Centro::class);
    }

    public function tipoInstructor()
    {
        return $this->belongsTo(TipoInstructor::class);
    }
    public function horarios()
    {
        return $this->hasMany(Horario::class);
    }
}