'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';

interface SignUpData {
  usuario: string;
  clave: string;
  contrasena: string;
  confirmarContrasena: string;
}

/**
 * Formulario de registro (sign up) en frontend.
 *
 * Este componente NO se conecta aun a la base de datos.
 * Por ahora solo valida datos localmente y muestra un mensaje de exito.
 */
export default function SignUpForm() {
  // Estado del formulario con los campos que solicitaste.
  const [form, setForm] = useState<SignUpData>({
    usuario: '',
    clave: '',
    contrasena: '',
    confirmarContrasena: '',
  });

  // Estados para mostrar retroalimentacion al usuario.
  const [error, setError] = useState<string | null>(null);
  const [exito, setExito] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setExito(null);

    // 1) Validar campos vacios.
    if (!form.usuario.trim() || !form.clave.trim() || !form.contrasena.trim()) {
      setError('Completa usuario, clave y contrasena.');
      return;
    }

    // 2) Validar longitud minima de contrasena.
    if (form.contrasena.length < 6) {
      setError('La contrasena debe tener al menos 6 caracteres.');
      return;
    }

    // 3) Validar confirmacion de contrasena.
    if (form.contrasena !== form.confirmarContrasena) {
      setError('La confirmacion de contrasena no coincide.');
      return;
    }

    setEnviando(true);

    // Simulacion de envio. Luego aqui se llamara al backend y a la BD.
    setTimeout(() => {
      setExito('Usuario creado correctamente (modo local, sin BD).');
      setEnviando(false);
      setForm({
        usuario: '',
        clave: '',
        contrasena: '',
        confirmarContrasena: '',
      });
    }, 350);
  };

  return (
    <section className="w-full max-w-lg rounded-2xl border border-[#c7c6ba] bg-transparent p-5 shadow-sm sm:p-7">
      {/* Titulo principal con color solicitado. */}
      <h1 className="mb-2 text-2xl font-bold text-[#283c2A] sm:text-3xl text-center">Registro del empleado</h1>
      <p className="mb-5 text-sm text-[#3f4b40] sm:mb-6 text-center">
        Completa los datos para validar el registro.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 justify-center items-center">
            <Image
                              src="/login.png" //imagen optimizada que se encuentra en public/login.jpg
                              alt="Logo login"
                              width={520} 
                              height={5 20}
                          sizes="(max-width: 640px) 180px, 280px"
                          className="h-auto w-full max-w-[180px] sm:max-w-[280px]"
                              //className="rounded-full" // Opcional: si quieres la imagen circular
                          />
        </div>
      

          <label htmlFor="usuario" className="text-sm font-medium text-[#283c2A]">
            Número de empleado
          </label>
          <input
            id="usuario"
            name="usuario"
            type="text"
            value={form.usuario}
            onChange={handleChange}
            className="rounded-md border border-[#b7b7ad] bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#283c2A]"
            placeholder=" 7 caracteres"
          />
        

        <div className="flex flex-col gap-1">
          <label htmlFor="clave" className="text-sm font-medium text-[#283c2A]">
            Número de plaza
          </label>
          <input
            id="clave"
            name="clave"
            type="text"
            value={form.clave}
            onChange={handleChange}
            className="rounded-md border border-[#b7b7ad] bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#283c2A]"
            placeholder="Este dato aparece en tú último recibo digital "
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="contrasena" className="text-sm font-medium text-[#283c2A]">
            Contraseña
          </label>
          <input
            id="contrasena"
            name="contrasena"
            type="password"
            value={form.contrasena}
            onChange={handleChange}
            className="rounded-md border border-[#b7b7ad] bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#283c2A]"
            placeholder="whatever you want, but dont forget it!"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="confirmarContrasena"
            className="text-sm font-medium text-[#283c2A]"
          >
            Confirmar contrasena
          </label>
          <input
            id="confirmarContrasena"
            name="confirmarContrasena"
            type="password"
            value={form.confirmarContrasena}
            onChange={handleChange}
            className="rounded-md border border-[#b7b7ad] bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#283c2A]"
            placeholder="Repite la contrasena"
          />
        </div>

        {error && <p className="text-sm font-medium text-red-700">{error}</p>}
        {exito && <p className="text-sm font-medium text-green-700">{exito}</p>}

        <button
          type="submit"
          disabled={enviando}
          className="mt-2 rounded-md bg-[#283c2A] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#1f2f21] disabled:opacity-60"
        >
          {enviando ? 'Creando...' : 'Crear usuario'}
        </button>
      </form>
    </section>
  );
}
