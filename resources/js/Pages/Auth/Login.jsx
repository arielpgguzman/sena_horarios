import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="INGRESAR" />
            <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
                
                {/* Fondo con efecto */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 via-black to-black" />
                
                {/* Destellos dinámicos */}
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl animate-ping" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-ping" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-pulse" />

                {/* Logo - Ojo azul que lleva al welcome */}
                <div className="absolute top-6 left-6 z-20">
                    <Link href={route('welcome')} className="inline-block">
                        <svg width="50" height="35" viewBox="0 0 200 120" className="drop-shadow-[0_0_15px_rgba(0,150,255,0.8)] hover:drop-shadow-[0_0_25px_rgba(0,150,255,1)] transition-all duration-300 hover:scale-110">
                            <ellipse cx="100" cy="60" rx="90" ry="55" fill="#0a0a1a" stroke="#0044AA" strokeWidth="3" />
                            <defs>
                                <radialGradient id="eyeLogoLogin2">
                                    <stop offset="0%" stopColor="#00BFFF" stopOpacity="1" />
                                    <stop offset="30%" stopColor="#0080FF" stopOpacity="0.9" />
                                    <stop offset="60%" stopColor="#0044FF" stopOpacity="0.6" />
                                    <stop offset="100%" stopColor="#0000AA" stopOpacity="0" />
                                </radialGradient>
                            </defs>
                            <ellipse cx="100" cy="60" rx="60" ry="45" fill="url(#eyeLogoLogin2)" />
                            <ellipse cx="100" cy="60" rx="12" ry="35" fill="#000022" />
                            <ellipse cx="100" cy="60" rx="6" ry="28" fill="#000000" />
                            <ellipse cx="95" cy="50" rx="4" ry="6" fill="white" opacity="0.5" />
                        </svg>
                    </Link>
                </div>

                {status && (
                    <div className="relative z-10 mb-6 text-sm font-medium text-green-400 bg-green-900/20 px-6 py-3 rounded-lg border border-green-800 animate-pulse">
                        {status}
                    </div>
                )}

                {/* Recuadro azul */}
                <div className="relative z-10 w-full max-w-md mx-auto px-4">
                    <div className="relative bg-blue-950/40 backdrop-blur-sm rounded-3xl p-8 border border-blue-800/50 shadow-[0_0_40px_rgba(0,100,255,0.3)]">
                        
                        <div className="absolute -inset-1 bg-blue-600/10 rounded-3xl blur-xl" />
                        
                        <div className="relative">
                            <h1 className="text-4xl font-black text-center mb-8">
                                <span className="text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.8)] animate-pulse">
                                    INGRESAR
                                </span>
                            </h1>

                            <form onSubmit={submit} className="space-y-6">
                                <div>
                                    <InputLabel htmlFor="email" value="Correo Electrónico" className="text-blue-300 font-semibold" />
                                    <TextInput
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        className="mt-2 block w-full bg-black border-blue-700 text-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg placeholder-blue-800"
                                        autoComplete="username"
                                        isFocused={true}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="ejemplo@correo.com"
                                    />
                                    <InputError message={errors.email} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="password" value="Contraseña" className="text-blue-300 font-semibold" />
                                    <TextInput
                                        id="password"
                                        type="password"
                                        name="password"
                                        value={data.password}
                                        className="mt-2 block w-full bg-black border-blue-700 text-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg placeholder-blue-800"
                                        autoComplete="current-password"
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="••••••••"
                                    />
                                    <InputError message={errors.password} className="mt-2" />
                                </div>

                                <label className="flex items-center">
                                    <Checkbox
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="rounded border-blue-700 bg-black text-blue-500 focus:ring-blue-500"
                                    />
                                    <span className="ms-2 text-sm text-blue-300">
                                        Recordarme
                                    </span>
                                </label>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full px-6 py-3 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:shadow-[0_0_35px_rgba(220,38,38,0.7)] transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {processing ? 'INGRESANDO...' : 'INGRESAR'}
                                </button>

                                <div className="flex flex-col gap-3 text-center pt-4 border-t border-blue-900/50">
                                    {canResetPassword && (
                                        <Link
                                            href={route('password.request')}
                                            className="text-sm text-blue-400 hover:text-blue-300 transition-colors duration-300"
                                        >
                                            ¿Olvidaste tu contraseña?
                                        </Link>
                                    )}
                                    <Link
                                            href={route('register')}
                                            className="text-sm text-blue-400 hover:text-blue-300 transition-colors duration-300"
                                        >
                                            ¿No tienes cuenta? Regístrate
                                        </Link>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </GuestLayout>
        );
    }