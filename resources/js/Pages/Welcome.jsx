import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    return (
        <>
            <Head title="PÁGINA DE ARIEL" />
            <div className="relative min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden">
                
                {/* Fondo con efecto de partículas */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 via-black to-black" />
                
                {/* DOS OJOS GIGANTES DE DRAGÓN */}
                <div className="absolute inset-0 flex items-center justify-center gap-40">
                    
                    {/* Ojo Izquierdo */}
                    <div className="relative">
                        {/* Brillo exterior */}
                        <div className="absolute -inset-20 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
                        <div className="absolute -inset-10 bg-blue-500/30 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.5s' }} />
                        
                        {/* Forma del ojo (alargado tipo dragón) */}
                        <svg width="200" height="120" viewBox="0 0 200 120" className="drop-shadow-[0_0_30px_rgba(0,150,255,0.8)]">
                            {/* Contorno del ojo */}
                            <ellipse cx="100" cy="60" rx="90" ry="55" fill="#0a0a1a" stroke="#0044AA" strokeWidth="3" />
                            
                            {/* Iris azul brillante */}
                            <defs>
                                <radialGradient id="blueGlow1">
                                    <stop offset="0%" stopColor="#00BFFF" stopOpacity="1" />
                                    <stop offset="30%" stopColor="#0080FF" stopOpacity="0.9" />
                                    <stop offset="60%" stopColor="#0044FF" stopOpacity="0.6" />
                                    <stop offset="100%" stopColor="#0000AA" stopOpacity="0" />
                                </radialGradient>
                            </defs>
                            <ellipse cx="100" cy="60" rx="60" ry="45" fill="url(#blueGlow1)" />
                            
                            {/* Pupila vertical (dragón) */}
                            <ellipse cx="100" cy="60" rx="12" ry="35" fill="#000022" />
                            <ellipse cx="100" cy="60" rx="6" ry="28" fill="#000000" />
                            
                            {/* Brillo en la pupila */}
                            <ellipse cx="95" cy="50" rx="4" ry="6" fill="white" opacity="0.5" />
                            
                            {/* Venas del ojo */}
                            <path d="M15 60 Q30 40 40 45" stroke="#0044CC" strokeWidth="1" fill="none" opacity="0.6" />
                            <path d="M10 70 Q30 80 40 75" stroke="#0044CC" strokeWidth="1" fill="none" opacity="0.6" />
                            <path d="M160 45 Q170 40 185 60" stroke="#0044CC" strokeWidth="1" fill="none" opacity="0.6" />
                            <path d="M160 75 Q170 80 185 60" stroke="#0044CC" strokeWidth="1" fill="none" opacity="0.6" />
                            
                            {/* Escamas alrededor del ojo */}
                            <path d="M50 15 Q70 10 100 8" stroke="#1a1a3a" strokeWidth="2" fill="none" />
                            <path d="M100 8 Q130 10 150 15" stroke="#1a1a3a" strokeWidth="2" fill="none" />
                            <path d="M50 105 Q70 112 100 115" stroke="#1a1a3a" strokeWidth="2" fill="none" />
                            <path d="M100 115 Q130 112 150 105" stroke="#1a1a3a" strokeWidth="2" fill="none" />
                        </svg>
                    </div>

                    {/* Ojo Derecho */}
                    <div className="relative">
                        {/* Brillo exterior */}
                        <div className="absolute -inset-20 bg-blue-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.3s' }} />
                        <div className="absolute -inset-10 bg-blue-500/30 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.8s' }} />
                        
                        {/* Forma del ojo (alargado tipo dragón) */}
                        <svg width="200" height="120" viewBox="0 0 200 120" className="drop-shadow-[0_0_30px_rgba(0,150,255,0.8)]">
                            {/* Contorno del ojo */}
                            <ellipse cx="100" cy="60" rx="90" ry="55" fill="#0a0a1a" stroke="#0044AA" strokeWidth="3" />
                            
                            {/* Iris azul brillante */}
                            <defs>
                                <radialGradient id="blueGlow2">
                                    <stop offset="0%" stopColor="#00BFFF" stopOpacity="1" />
                                    <stop offset="30%" stopColor="#0080FF" stopOpacity="0.9" />
                                    <stop offset="60%" stopColor="#0044FF" stopOpacity="0.6" />
                                    <stop offset="100%" stopColor="#0000AA" stopOpacity="0" />
                                </radialGradient>
                            </defs>
                            <ellipse cx="100" cy="60" rx="60" ry="45" fill="url(#blueGlow2)" />
                            
                            {/* Pupila vertical (dragón) */}
                            <ellipse cx="100" cy="60" rx="12" ry="35" fill="#000022" />
                            <ellipse cx="100" cy="60" rx="6" ry="28" fill="#000000" />
                            
                            {/* Brillo en la pupila */}
                            <ellipse cx="105" cy="50" rx="4" ry="6" fill="white" opacity="0.5" />
                            
                            {/* Venas del ojo */}
                            <path d="M15 60 Q30 40 40 45" stroke="#0044CC" strokeWidth="1" fill="none" opacity="0.6" />
                            <path d="M10 70 Q30 80 40 75" stroke="#0044CC" strokeWidth="1" fill="none" opacity="0.6" />
                            <path d="M160 45 Q170 40 185 60" stroke="#0044CC" strokeWidth="1" fill="none" opacity="0.6" />
                            <path d="M160 75 Q170 80 185 60" stroke="#0044CC" strokeWidth="1" fill="none" opacity="0.6" />
                            
                            {/* Escamas alrededor del ojo */}
                            <path d="M50 15 Q70 10 100 8" stroke="#1a1a3a" strokeWidth="2" fill="none" />
                            <path d="M100 8 Q130 10 150 15" stroke="#1a1a3a" strokeWidth="2" fill="none" />
                            <path d="M50 105 Q70 112 100 115" stroke="#1a1a3a" strokeWidth="2" fill="none" />
                            <path d="M100 115 Q130 112 150 105" stroke="#1a1a3a" strokeWidth="2" fill="none" />
                        </svg>
                    </div>
                </div>


                {/* Destellos azules */}
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl animate-ping" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-ping" style={{ animationDelay: '1s' }} />

                {/* Contenido principal */}
                <div className="relative z-10 text-center px-6">
                    
                    {/* Título principal */}
                    <h1 className="text-6xl md:text-8xl font-black mb-16 animate-pulse">
                        <span className="text-blue-500 drop-shadow-[0_0_20px_rgba(59,130,246,0.8)]">
                            PÁGINA DE ARIEL
                        </span>
                    </h1>

                    {/* Botones */}
                    {auth.user ? (
                        <Link
                            href={route('dashboard')}
                            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-blue-600 text-white text-xl font-bold rounded-full hover:bg-blue-700 transition-all duration-300 shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:shadow-[0_0_50px_rgba(59,130,246,0.8)] transform hover:scale-105"
                        >
                            <span>INGRESAR</span>
                            <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </Link>
                    ) : (
                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                            <Link
                                href={route('login')}
                                className="group relative inline-flex items-center gap-3 px-10 py-5 bg-blue-600 text-white text-xl font-bold rounded-full hover:bg-blue-700 transition-all duration-300 shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:shadow-[0_0_50px_rgba(59,130,246,0.8)] transform hover:scale-105"
                            >
                                <span>INGRESAR</span>
                                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </Link>
                            <Link
                                href={route('register')}
                                className="group relative inline-flex items-center gap-3 px-10 py-5 bg-blue-600 text-white text-xl font-bold rounded-full hover:bg-blue-700 transition-all duration-300 shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:shadow-[0_0_50px_rgba(59,130,246,0.8)] transform hover:scale-105"
                            >
                                <span>REGISTRARSE</span>
                                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                </svg>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}