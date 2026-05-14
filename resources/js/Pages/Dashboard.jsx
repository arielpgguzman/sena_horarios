import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="relative min-h-screen bg-black overflow-hidden">
                {/* Fondo con efecto */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 via-black to-black" />
                
                {/* Destellos dinámicos */}
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl animate-ping" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-ping" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-pulse" />

                <div className="relative z-10 py-12">
                    <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                        <div className="overflow-hidden bg-blue-950/40 backdrop-blur-sm shadow-sm border border-blue-800/50 sm:rounded-3xl shadow-[0_0_40px_rgba(0,100,255,0.3)]">
                            <div className="p-6 text-center">
                                {/* Ojo decorativo */}
                                <div className="flex justify-center mb-6">
                                    <svg width="80" height="55" viewBox="0 0 200 120" className="drop-shadow-[0_0_20px_rgba(0,150,255,0.8)]">
                                        <ellipse cx="100" cy="60" rx="90" ry="55" fill="#0a0a1a" stroke="#0044AA" strokeWidth="3" />
                                        <defs>
                                            <radialGradient id="eyeDash">
                                                <stop offset="0%" stopColor="#00BFFF" stopOpacity="1" />
                                                <stop offset="30%" stopColor="#0080FF" stopOpacity="0.9" />
                                                <stop offset="60%" stopColor="#0044FF" stopOpacity="0.6" />
                                                <stop offset="100%" stopColor="#0000AA" stopOpacity="0" />
                                            </radialGradient>
                                        </defs>
                                        <ellipse cx="100" cy="60" rx="60" ry="45" fill="url(#eyeDash)" />
                                        <ellipse cx="100" cy="60" rx="12" ry="35" fill="#000022" />
                                        <ellipse cx="100" cy="60" rx="6" ry="28" fill="#000000" />
                                        <ellipse cx="95" cy="50" rx="4" ry="6" fill="white" opacity="0.5" />
                                    </svg>
                                </div>

                                <h1 className="text-3xl font-black text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.8)] animate-pulse mb-4">
                                    BIENVENIDO AL SENA
                                </h1>
                                
                                <p className="text-blue-300 text-lg mb-8">
                                    ¡Has iniciado sesión correctamente!
                                </p>

                                {/* Tarjetas de acceso rápido */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                                    <Link 
                                        href={route('profile.edit')}
                                        className="bg-blue-950/60 border border-blue-700/50 rounded-2xl p-6 hover:bg-blue-900/60 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(0,150,255,0.4)]"
                                    >
                                        <div className="text-4xl mb-3">👤</div>
                                        <h3 className="text-blue-300 font-bold text-lg mb-2">Mi Perfil</h3>
                                        <p className="text-blue-400/60 text-sm">Editar información personal</p>
                                    </Link>

                                    <div className="bg-blue-950/60 border border-blue-700/50 rounded-2xl p-6 hover:bg-blue-900/60 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(0,150,255,0.4)]">
                                        <div className="text-4xl mb-3">📅</div>
                                        <h3 className="text-blue-300 font-bold text-lg mb-2">Horarios</h3>
                                        <p className="text-blue-400/60 text-sm">Próximamente</p>
                                    </div>

                                    <div className="bg-blue-950/60 border border-blue-700/50 rounded-2xl p-6 hover:bg-blue-900/60 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(0,150,255,0.4)]">
                                        <div className="text-4xl mb-3">📚</div>
                                        <h3 className="text-blue-300 font-bold text-lg mb-2">Cursos</h3>
                                        <p className="text-blue-400/60 text-sm">Próximamente</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}