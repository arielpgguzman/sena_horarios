<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProfileUpdateRequest;
use App\Models\Centro;
use App\Models\TipoInstructor;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function edit(Request $request): Response
    {
        $user = $request->user();
        $profileData = [
            'mustVerifyEmail' => $user instanceof MustVerifyEmail,
            'status' => session('status'),
            'centros' => Centro::all(),
            'tiposInstructor' => TipoInstructor::all(),
        ];

        if ($user->rol === 'instructor') {
            $profileData['instructor'] = $user->instructor;
        } elseif ($user->rol === 'aprendiz') {
            $profileData['aprendiz'] = $user->aprendiz;
        }

        return Inertia::render('Profile/Edit', $profileData);
    }

    public function update(ProfileUpdateRequest $request): RedirectResponse
    {
        $user = $request->user();
        
        $user->fill([
            'name' => $request->name . ' ' . $request->apellido,
            'email' => $request->email,
        ]);

        if ($user->isDirty('email')) {
            $user->email_verified_at = null;
        }

        $user->save();

        if ($user->rol === 'instructor' && $user->instructor) {
            $user->instructor->update([
                'nombre' => $request->name,
                'apellido' => $request->apellido,
                'email' => $request->email,
                'cedula' => $request->cedula,
                'telefono' => $request->telefono,
                'direccion' => $request->direccion,
                'centro_id' => $request->centro_id,
                'tipo_instructor_id' => $request->tipo_instructor_id,
            ]);
        } elseif ($user->rol === 'aprendiz' && $user->aprendiz) {
            $user->aprendiz->update([
                'nombre' => $request->name,
                'apellido' => $request->apellido,
                'email' => $request->email,
                'cedula' => $request->cedula,
                'telefono' => $request->telefono,
                'direccion' => $request->direccion,
                'codigo' => $request->codigo,
                'centro_id' => $request->centro_id,
            ]);
        }

        return Redirect::route('profile.edit')->with('status', 'profile-updated');
    }

    public function destroy(Request $request): RedirectResponse
    {
        $request->validate([
            'password' => ['required', 'current_password'],
        ]);

        $user = $request->user();
        Auth::logout();
        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return Redirect::to('/');
    }
}