/**
 * Componente principal de la página de inicio.
 * La page.tsx importa este componente y lo renderiza — nada más.
 * PAGINA DE INICIO: Es la primera página que ve el usuario al entrar a la aplicación.
 */

"use client";

import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  const handleSimulatedRedirect = (target: 'mis-solicitudes' | 'autorizados') => {
    router.push(`/usuarios?vista=${target}`);
  };

  return (
    
   <main className="w-full px-4 py-8 md:px-10 my-10 transition-all duration-300"> 
      
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-[#6E795A] tracking-tight uppercase">
          SIJAN guarderias
        </h1>
        <p className="mt-2 text-gray-500 text-lg">
          Panel principal con accesos rápidos a funcionalidades administrativas y de gestión.
        </p>
      </header>

      {/* GRID AJUSTADO: 
         - lg:grid-cols-3 permite que las 3 columnas principales llenen el ancho.
      */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        
        {/* Caja 1: Administrativo */}
        <article className="rounded-2xl border border-[#d8dfcb] bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-4 text-lg font-semibold text-[#4f5c40]">Administrativo Escolar</h2>
          <nav className="rounded-xl bg-[#f3f6ed] p-3">
            <ul className="space-y-2 text-sm text-[#3e4932]">
              <li className="rounded-md bg-white px-3 py-2 border border-gray-100">1. Bitácora</li>
              <li className="rounded-md bg-white px-3 py-2 border border-gray-100">2. Ciclo Escolar</li>
              <li className="rounded-md bg-white px-3 py-2 border border-gray-100">3. Reporte General</li>
            </ul>
          </nav>
        </article>

        {/* Caja 2: Gestión */}
        <article className="rounded-2xl border border-[#d8dfcb] bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-4 text-lg font-semibold text-[#4f5c40]">Gestión</h2>
          <nav className="rounded-xl bg-[#f3f6ed] p-3">
            <ul className="grid grid-cols-1 gap-2 text-sm text-[#3e4932]">
              <li className="rounded-md bg-white px-3 py-2 border border-gray-100">1. Citas Programadas</li>
              <li className="rounded-md bg-white px-3 py-2 border border-gray-100">2. Configuración</li>
              <li className="rounded-md bg-white px-3 py-2 border border-gray-100">3. Alumnos</li>
              <li className="rounded-md bg-white px-3 py-2 border border-gray-100">4. Autorizados</li>
              <li className="rounded-md bg-white px-3 py-2 border border-gray-100">5. Beneficiario</li>
              <li className="rounded-md bg-white px-3 py-2 border border-gray-100">6. Solicitudes</li>
            </ul> //
          </nav>
        </article>

      
        {/* Botones inferiores */}
        <button
          type="button"
          onClick={() => handleSimulatedRedirect('mis-solicitudes')}
          className="rounded-2xl border border-[#d8dfcb] bg-white p-5 text-left shadow-sm transition hover:scale-[1.02] hover:border-[#b9c7a4] hover:shadow-md sm:p-6"
        >
          <h2 className="text-lg font-semibold text-[#4f5c40]">Mis Solicitudes</h2>
          <p className="mt-2 text-sm text-gray-600">Gestione sus trámites aquí.</p>
        </button>

        <button
          type="button"
          onClick={() => handleSimulatedRedirect('autorizados')}
          className="rounded-2xl border border-[#d8dfcb] bg-white p-5 text-left shadow-sm transition hover:scale-[1.02] hover:border-[#b9c7a4] hover:shadow-md sm:p-6"
        >
          <h2 className="text-lg font-semibold text-[#4f5c40]">Autorizados</h2>
          <p className="mt-2 text-sm text-gray-600">Ver personal y alumnos.</p>
        </button>

      </section>
    </main>
  );
}