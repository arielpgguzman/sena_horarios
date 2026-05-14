<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Aprendiz extends Model
{
    use HasFactory;
    
    protected $table = 'aprendices';
    
    protected $fillable = [
        'user_id',
        'centro_id',
        'codigo',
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
}