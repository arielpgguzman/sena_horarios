import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';

export default function Edit({ mustVerifyEmail, status, centros, tiposInstructor }) {
    const user = usePage().props.auth.user;
    
    const rolData = user.rol === 'instructor' ? user.instructor : user.aprendiz;
    
    const nombreCompleto = user.name || '';
    const ultimoEspacio = nombreCompleto.lastIndexOf(' ');
    const soloNombre = ultimoEspacio > 0 ? nombreCompleto.substring(0, ultimoEspacio) : nombreCompleto;
    const soloApellido = ultimoEspacio > 0 ? nombreCompleto.substring(ultimoEspacio + 1) : '';
    
    const { data, setData, patch, errors, processing } = useForm({
        name: soloNombre || rolData?.nombre || '',
        apellido: soloApellido || rolData?.apellido || '',
        email: user.email || '',
        cedula: rolData?.cedula || '',
        telefono: rolData?.telefono || '',
        direccion: rolData?.direccion || '',
        centro_id: rolData?.centro_id || '',
        tipo_instructor_id: rolData?.tipo_instructor_id || '',
        codigo: user.rol === 'aprendiz' ? rolData?.codigo : '',
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight">
                    <span className="text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">
                        Perfil de {user.rol === 'instructor' ? 'Instructor' : 'Aprendiz'}
                    </span>
                </h2>
            }
        >
            <Head title="Perfil" />

            <div className="relative min-h-[calc(100vh-64px)] bg-black overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 via-black to-black" />
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl animate-ping" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-ping" style={{ animationDelay: '1s' }} />

                <div className="relative z-10 py-12">
                    <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                        
                        <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-800/50 rounded-3xl shadow-[0_0_40px_rgba(0,100,255,0.3)] p-4 sm:p-8">
                            <form onSubmit={submit} className="max-w-xl space-y-6">
                                <header>
                                    <h2 className="text-2xl font-black text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.6)]">
                                        Información del Perfil
                                    </h2>
                                    <p className="mt-1 text-sm text-blue-300">
                                        Actualiza tu información de {user.rol}.
                                    </p>
                                </header>

                                <div>
                                    <InputLabel htmlFor="name" value="Nombre" className="text-blue-300 font-semibold" />
                                    <TextInput id="name" className="mt-2 block w-full bg-black border-blue-700 text-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg placeholder-blue-800" value={data.name} onChange={(e) => setData('name', e.target.value)} required autoComplete="name" />
                                    <InputError message={errors.name} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="apellido" value="Apellido" className="text-blue-300 font-semibold" />
                                    <TextInput id="apellido" className="mt-2 block w-full bg-black border-blue-700 text-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg placeholder-blue-800" value={data.apellido} onChange={(e) => setData('apellido', e.target.value)} required />
                                    <InputError message={errors.apellido} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="email" value="Email" className="text-blue-300 font-semibold" />
                                    <TextInput id="email" type="email" className="mt-2 block w-full bg-black border-blue-700 text-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg placeholder-blue-800" value={data.email} onChange={(e) => setData('email', e.target.value)} required autoComplete="username" />
                                    <InputError message={errors.email} className="mt-2" />
                                </div>

                                {user.rol === 'aprendiz' && (
                                    <div>
                                        <InputLabel htmlFor="codigo" value="Código de Aprendiz" className="text-blue-300 font-semibold" />
                                        <TextInput id="codigo" className="mt-2 block w-full bg-black border-blue-700 text-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg placeholder-blue-800" value={data.codigo} onChange={(e) => setData('codigo', e.target.value)} required />
                                        <InputError message={errors.codigo} className="mt-2" />
                                    </div>
                                )}

                                <div>
                                    <InputLabel htmlFor="cedula" value="Cédula" className="text-blue-300 font-semibold" />
                                    <TextInput id="cedula" className="mt-2 block w-full bg-black border-blue-700 text-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg placeholder-blue-800" value={data.cedula} onChange={(e) => setData('cedula', e.target.value)} required />
                                    <InputError message={errors.cedula} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="telefono" value="Teléfono" className="text-blue-300 font-semibold" />
                                    <TextInput id="telefono" className="mt-2 block w-full bg-black border-blue-700 text-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg placeholder-blue-800" value={data.telefono} onChange={(e) => setData('telefono', e.target.value)} required />
                                    <InputError message={errors.telefono} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="direccion" value="Dirección" className="text-blue-300 font-semibold" />
                                    <TextInput id="direccion" className="mt-2 block w-full bg-black border-blue-700 text-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg placeholder-blue-800" value={data.direccion} onChange={(e) => setData('direccion', e.target.value)} />
                                    <InputError message={errors.direccion} className="mt-2" />
                                </div>

                                {/* Tipo de Instructor (solo instructores) */}
                                {user.rol === 'instructor' && (
                                    <div>
                                        <InputLabel htmlFor="tipo_instructor_id" value="Tipo de Instructor" className="text-blue-300 font-semibold" />
                                        <select id="tipo_instructor_id" className="mt-2 block w-full bg-black border-blue-700 text-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" value={data.tipo_instructor_id} onChange={(e) => setData('tipo_instructor_id', e.target.value)}>
                                            <option value="">Seleccionar tipo...</option>
                                            {tiposInstructor && tiposInstructor.map((tipo) => (
                                                <option key={tipo.id} value={tipo.id}>{tipo.nombre}</option>
                                            ))}
                                        </select>
                                        <InputError message={errors.tipo_instructor_id} className="mt-2" />
                                    </div>
                                )}

                                <div>
                                    <InputLabel htmlFor="centro_id" value="Centro de Formación" className="text-blue-300 font-semibold" />
                                    <select id="centro_id" className="mt-2 block w-full bg-black border-blue-700 text-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" value={data.centro_id} onChange={(e) => setData('centro_id', e.target.value)}>
                                        <option value="">Seleccionar centro...</option>
                                        {centros && centros.map((centro) => (
                                            <option key={centro.id} value={centro.id}>{centro.nombre} ({centro.codigo})</option>
                                        ))}
                                    </select>
                                    <InputError message={errors.centro_id} className="mt-2" />
                                </div>

                                <div className="flex items-center gap-4">
                                    <button type="submit" disabled={processing} className="px-6 py-3 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:shadow-[0_0_35px_rgba(220,38,38,0.7)] transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
                                        {processing ? 'GUARDANDO...' : 'GUARDAR'}
                                    </button>
                                    {status === 'profile-updated' && (
                                        <p className="text-sm text-green-400 animate-pulse font-bold">✅ Guardado correctamente</p>
                                    )}
                                </div>
                            </form>
                        </div>

                        <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-800/50 rounded-3xl shadow-[0_0_40px_rgba(0,100,255,0.3)] p-4 sm:p-8">
                            <UpdatePasswordForm className="max-w-xl" />
                        </div>

                        <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-800/50 rounded-3xl shadow-[0_0_40px_rgba(0,100,255,0.3)] p-4 sm:p-8">
                            <DeleteUserForm className="max-w-xl" />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}