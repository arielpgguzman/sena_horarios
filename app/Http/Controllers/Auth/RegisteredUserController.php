<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Instructor;
use App\Models\Aprendiz;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'apellido' => 'required|string|max:45',
            'email' => 'required|string|lowercase|email|max:255|unique:'.User::class,
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'rol' => 'required|in:instructor,aprendiz',
        ]);

        $user = User::create([
            'name' => $request->name . ' ' . $request->apellido,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'rol' => $request->rol,
        ]);

        if ($user->rol === 'instructor') {
            Instructor::create([
                'user_id' => $user->id,
                'nombre' => $request->name,
                'apellido' => $request->apellido,
                'email' => $user->email,
                'cedula' => null,
                'telefono' => null,
                'direccion' => null,
                'centro_id' => null,
            ]);
        } else {
            Aprendiz::create([
                'user_id' => $user->id,
                'nombre' => $request->name,
                'apellido' => $request->apellido,
                'email' => $user->email,
                'cedula' => null,
                'telefono' => null,
                'direccion' => null,
                'codigo' => null,
                'centro_id' => null,
            ]);
        }

        event(new Registered($user));

        Auth::login($user);

        return redirect(route('dashboard', absolute: false));
    }
}