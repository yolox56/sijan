import Link from 'next/link';

/**
 * Componente principal de la página de inicio.
 * La page.tsx importa este componente y lo renderiza — nada más.
 */
export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center flex-1 p-12 gap-6 text-center">
      <h1 className="text-4xl font-bold text-[#6E795A]">sijan guarderias</h1>
      <p className="text-gray-600 max-w-lg">
        Bienvenido a la aplicación de gestión de guarderías.
         Aquí podrás administrar usuarios, programar actividades y mucho más. ¡Explora las funcionalidades y disfruta de la experiencia!
      </p>
      <Link
        href="/usuarios"
        className="mt-4 bg-[#6E795A] text-white px-6 py-3 rounded-lg hover:bg-[#5a674a] transition-colors"
      >
        Ver Usuarios //iniciar sesion o registrarse
      </Link>
    </main>
  );
}
