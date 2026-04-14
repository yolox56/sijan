import Link from 'next/link';

/**
 * Barra de navegación compartida por toda la aplicación.
 * Se incluye en el layout raíz para que aparezca en todas las páginas.
 */
export default function Navbar() {
  return (
    <nav className="bg-[#6E795A] text-white px-4 py-3 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-5 gap-y-2">
        <span className="w-full text-lg font-bold sm:w-auto">sijan guarderias</span>
      <Link href="/" className="text-sm hover:underline sm:text-base">
        Inicio
      </Link>
      <Link href="/usuarios" className="text-sm hover:underline sm:text-base">
        Usuarios
      </Link>
      <Link href="/login" className="text-sm hover:underline sm:text-base">
        Login
      </Link>
      <Link href="/sign_up" className="text-sm hover:underline sm:text-base">
        Sign Up
      </Link>
      </div>
    </nav>
  );
}
