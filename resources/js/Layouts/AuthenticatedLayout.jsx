import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    return (
        <div className="min-h-screen bg-black overflow-x-hidden">
            <nav className="border-b border-blue-900/50 bg-black">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between items-center">
                        {/* Logo + ATRAS */}
                        <div className="flex items-center">
                            <Link href={route().current('profile.edit') ? route('dashboard') : route('welcome')} className="flex items-center">
                                <svg width="40" height="28" viewBox="0 0 200 120" className="drop-shadow-[0_0_10px_rgba(0,150,255,0.8)] hover:drop-shadow-[0_0_20px_rgba(0,150,255,1)] transition-all duration-300 hover:scale-110">
                                    <ellipse cx="100" cy="60" rx="90" ry="55" fill="#0a0a1a" stroke="#0044AA" strokeWidth="3" />
                                    <defs>
                                        <radialGradient id="navEye2">
                                            <stop offset="0%" stopColor="#00BFFF" stopOpacity="1" />
                                            <stop offset="30%" stopColor="#0080FF" stopOpacity="0.9" />
                                            <stop offset="60%" stopColor="#0044FF" stopOpacity="0.6" />
                                            <stop offset="100%" stopColor="#0000AA" stopOpacity="0" />
                                        </radialGradient>
                                    </defs>
                                    <ellipse cx="100" cy="60" rx="60" ry="45" fill="url(#navEye2)" />
                                    <ellipse cx="100" cy="60" rx="12" ry="35" fill="#000022" />
                                    <ellipse cx="100" cy="60" rx="6" ry="28" fill="#000000" />
                                    <ellipse cx="95" cy="50" rx="4" ry="6" fill="white" opacity="0.5" />
                                </svg>
                                <span className="ml-3 text-red-600 font-bold text-lg drop-shadow-[0_0_8px_rgba(220,38,38,0.6)] hidden sm:block">
                                    ATRÁS
                                </span>
                            </Link>
                        </div>

                        {/* Menú usuario (desktop) */}
                        <div className="hidden sm:flex sm:items-center gap-4">
                            <span className="text-yellow-400 text-sm font-bold animate-pulse drop-shadow-[0_0_10px_rgba(234,179,8,0.8)]">
                                🔥 {user.name}
                            </span>
                            <Link
                                href={route('profile.edit')}
                                className="text-blue-300 hover:text-blue-200 transition-colors duration-300 text-sm"
                            >
                                Perfil
                            </Link>
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="text-red-400 hover:text-red-300 transition-colors duration-300 text-sm"
                            >
                                Salir
                            </Link>
                        </div>

                        {/* Hamburguesa móvil */}
                        <div className="flex items-center sm:hidden">
                            <button
                                onClick={() => setShowingNavigationDropdown(!showingNavigationDropdown)}
                                className="text-blue-400 hover:text-blue-300"
                            >
                                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                    <path
                                        className={!showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                    <path
                                        className={showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Menú móvil */}
                <div className={(showingNavigationDropdown ? 'block' : 'hidden') + ' sm:hidden border-t border-blue-900/50'}>
                    <div className="space-y-1 pb-3 pt-2 px-4">
                        <div className="text-yellow-400 text-sm pt-2 font-bold">
                            🔥 {user.name}
                        </div>
                        <Link
                            href={route('profile.edit')}
                            className="block py-2 text-blue-300 hover:text-blue-200 text-sm"
                        >
                            Perfil
                        </Link>
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="block py-2 text-red-400 hover:text-red-300 text-sm"
                        >
                            Salir
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Header opcional */}
            {header && (
                <header className="bg-blue-950/30 border-b border-blue-900/30">
                    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            {/* Contenido principal */}
            <main className="overflow-x-hidden">{children}</main>
        </div>
    );
}