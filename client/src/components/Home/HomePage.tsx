"use client";

import { useRouter } from 'next/navigation';

/**
 * Componente principal de la página de inicio.
 * La page.tsx importa este componente y lo renderiza — nada más.
 * PAGINA DE INICIO: Es la primera página que ve el usuario al entrar a la aplicación.
 */

export default function HomePage() {
  const router = useRouter();

  const handleSimulatedRedirect = (target: 'mis-solicitudes' | 'autorizados') => {
    // Simula una redireccion enviando al modulo de usuarios con una vista objetivo en query params.
    router.push(`/usuarios?vista=${target}`);
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-2 py-8 sm:px-4  my-10"> 
      <header className="mb-6 sm:mb-8 text-center">
        <h1 className="text-3xl font-bold text-[#6E795A] sm:text-4xl">SIJAN guarderias</h1>
        <p className="mt-2 max-w-3xl text-sm text-gray-600 sm:text-base">
          Panel principal con accesos rapidos a funcionalidades administrativas y de gestion.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3 lg:grid-rows-2">
        {/* Caja 1: modulo Administrativo Escolar con sidebar interno de accesos directos. */}
        <article className="rounded-2xl border border-[#d8dfcb] bg-white p-5 shadow-sm sm:p-6 lg:col-start-1 lg:row-start-1">
          <h2 className="mb-4 text-lg font-semibold text-[#4f5c40]">Administrativo Escolar</h2>
          <nav className="rounded-xl bg-[#f3f6ed] p-3">
            <ul className="space-y-2 text-sm text-[#3e4932]">
              <li className="rounded-md bg-white px-3 py-2">1. Bitacora</li>
              <li className="rounded-md bg-white px-3 py-2">2. Ciclo Escolar</li>
              <li className="rounded-md bg-white px-3 py-2">3. Reporte General</li>
            </ul>
          </nav>
        </article>

        {/* Caja 2: modulo Gestion con sidebar interno para las opciones operativas principales. */}
        <article className="rounded-2xl border border-[#d8dfcb] bg-white p-5 shadow-sm sm:p-6 lg:col-start-2 lg:row-start-1">
          <h2 className="mb-4 text-lg font-semibold text-[#4f5c40]">Gestion</h2>
          <nav className="rounded-xl bg-[#f3f6ed] p-3">
            <ul className="space-y-2 text-sm text-[#3e4932]">
              <li className="rounded-md bg-white px-3 py-2">1. Citas Programadas</li>
              <li className="rounded-md bg-white px-3 py-2">2. Configuracion de Citas</li>
              <li className="rounded-md bg-white px-3 py-2">3. Alumnos</li>
              <li className="rounded-md bg-white px-3 py-2">4. Autorizados</li>
              <li className="rounded-md bg-white px-3 py-2">5. Beneficiario</li>
              <li className="rounded-md bg-white px-3 py-2">6. Solicitudes</li>
            </ul>
          </nav>
        </article>

        {/* Caja 5: tarjeta vertical informativa con imagen de apoyo y datos de contacto. */}
        <article className="order-last overflow-hidden rounded-2xl border border-[#d8dfcb] bg-white shadow-sm lg:order-none lg:col-start-3 lg:row-start-1 lg:row-span-2">
          <div className="h-40 w-full bg-[linear-gradient(140deg,#8ea67a,#dfe9d0)]" aria-hidden="true" />
          <div className="space-y-2 p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-[#4f5c40]">Informacion de Contacto</h2>
            <p className="text-sm text-gray-700">
              <span className="font-medium text-[#3e4932]">Telefono:</span> (55) 1234 5678
            </p>
            <p className="text-sm text-gray-700">
              <span className="font-medium text-[#3e4932]">Ubicacion:</span> Av. Principal 123, Col. Centro
            </p>
          </div>
        </article>

        {/* Caja 3: al hacer clic simula redireccion a otra vista del sistema. */}
        <button
          type="button"
          onClick={() => handleSimulatedRedirect('mis-solicitudes')}
          className="rounded-2xl border border-[#d8dfcb] bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#b9c7a4] hover:shadow-md sm:p-6 lg:col-start-1 lg:row-start-2"
        >
          <h2 className="text-lg font-semibold text-[#4f5c40]">Mis Solicitudes</h2>
          <p className="mt-2 text-sm text-gray-600">Haz clic .</p>
        </button>

        {/* Caja 4: al hacer clic simula redireccion a la seccion de autorizados. */}
        <button
          type="button"
          onClick={() => handleSimulatedRedirect('autorizados')}
          className="rounded-2xl border border-[#d8dfcb] bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#b9c7a4] hover:shadow-md sm:p-6 lg:col-start-2 lg:row-start-2"
        >
          <h2 className="text-lg font-semibold text-[#4f5c40]">Autorizados</h2>
          <p className="mt-2 text-sm text-gray-600">Haz clic.</p>
        </button>
      </section>
    </main>
  );
}
