<?php

namespace App\Http\Requests;

use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProfileUpdateRequest extends FormRequest
{
    public function rules(): array
    {
        $user = $this->user();
        
        $rules = [
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'string',
                'lowercase',
                'email',
                'max:255',
                Rule::unique(User::class)->ignore($user->id),
            ],
        ];

        // Si es instructor, validar campos adicionales
        if ($user->rol === 'instructor') {
            $rules['apellido'] = ['required', 'string', 'max:45'];
            $rules['cedula'] = ['required', 'string', 'max:12', Rule::unique('instructores', 'cedula')->ignore($user->instructor?->id)];
            $rules['telefono'] = ['required', 'string', 'max:20'];
            $rules['direccion'] = ['nullable', 'string', 'max:150'];
            $rules['centro_id'] = ['nullable', 'exists:centros,id'];
            $rules['tipo_instructor_id'] = ['nullable', 'exists:tipo_instructors,id'];
        }

        // Si es aprendiz, validar campos adicionales
        if ($user->rol === 'aprendiz') {
            $rules['apellido'] = ['required', 'string', 'max:45'];
            $rules['codigo'] = ['required', 'string', 'max:45', Rule::unique('aprendices', 'codigo')->ignore($user->aprendiz?->id)];
            $rules['cedula'] = ['required', 'string', 'max:12', Rule::unique('aprendices', 'cedula')->ignore($user->aprendiz?->id)];
            $rules['telefono'] = ['required', 'string', 'max:20'];
            $rules['direccion'] = ['nullable', 'string', 'max:150'];
            $rules['centro_id'] = ['nullable', 'exists:centros,id'];
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'cedula.unique' => 'Esta cédula ya está registrada.',
            'codigo.unique' => 'Este código de aprendiz ya existe.',
        ];
    }
}
