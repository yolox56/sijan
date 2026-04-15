'use client';

import { FormEvent, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { LoginData, LoginResponse } from '@/types/usuario';
import Image from 'next/image'; // Componente correcto de Next.js para renderizar imagenes optimizadas.

/**
 * Formulario de inicio de sesion.
 * Este componente contiene:
 * 1) Los campos de usuario y contrasena.
 * 2) La validacion para verificar si el usuario existe.
 */
export default function LoginForm() {
  // Estado local del formulario.
  const [nombreUsuario, setNombreUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');

  // Estado de resultado para mostrar mensajes al usuario.
  const [error, setError] = useState<string | null>(null);
  const [exito, setExito] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setExito(null);

    // Valida campos vacios.
    if (!nombreUsuario.trim() || !contrasena.trim()) {
      setError('Debes completar los campos.');
      return;
    }

    try {
      setEnviando(true);

      // 1) Armamos el payload con las credenciales.
      const datosLogin: LoginData = {
        nombreUsuario,
        contrasena,
      };

      // 2) Llamamos al backend en POST /users/login.
      // El backend valida si el usuario existe y si la contrasena coincide.
      const respuesta = await apiFetch<LoginResponse>('/users/login', {
        method: 'POST',
        body: JSON.stringify(datosLogin),
      });

      // 3) Si no lanzo error, el login fue correcto.
      setExito(`${respuesta.mensaje} Bienvenido, ${respuesta.usuario.nombre}.`);

      // Limpia campos despues de iniciar sesion.
      setNombreUsuario('');
      setContrasena('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesion.');
    } finally {
      setEnviando(false);
    }
  };

  return (

    <section className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <h1 className="mb-1 text-xl font-semibold text-[#6E795A] sm:text-2xl text-center">Iniciar sesion</h1>
      <p className="mb-6 text-sm text-gray-600 text-center">
        Ten a la mano tu numero de empleado.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* --- INICIO DE LA IMAGEN CENTRADA --- */}
            <div className="mb-4 flex justify-center sm:mb-6">
                <Image 
                    src="/login.png" //imagen optimizada que se encuentra en public/login.jpg
                    alt="Logo Login"
                    width={520} 
                    height={520}
                sizes="(max-width: 640px) 180px, 280px"
                className="h-auto w-full max-w-[180px] sm:max-w-[280px]"
                    //className="rounded-full" // Opcional: si quieres la imagen circular
                />
            </div>
            {/* --- FIN DE LA IMAGEN --- */}
        <div className="flex flex-col gap-1">
          <label htmlFor="nombreUsuario" className="text-sm font-medium text-gray-700">
         Número de empleado:
          </label>
          <input
            id="nombreUsuario"
            name="nombreUsuario"
            type="text"
            value={nombreUsuario}
            onChange={(e) => setNombreUsuario(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#6E795A]"
           // placeholder="Ejemplo: admin"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="contrasena" className="text-sm font-medium text-gray-700">
            Contraseña:
          </label>
          <input
            id="contrasena"
            name="contrasena"
            type="password"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#6E795A]"
            placeholder="********"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {exito && <p className="text-sm text-green-700">{exito}</p>}

        <button
          type="submit"
          disabled={enviando}
          className="mt-2 rounded-md bg-[#6E795A] px-4 py-2 font-medium text-white transition-colors hover:bg-[#5a674a]"
        >
          {enviando ? 'Validando...' : 'Entrar'}
        </button>
      </form>
    </section>
  );
}
