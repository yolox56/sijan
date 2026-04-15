import SignUpForm from '@/components/sign_up/SignUpForm';

/**
 * Archivo de ruta para el navegador.
 *
 * Esta pagina responde a /sign_up y renderiza el formulario.
 * Aqui no hay logica de negocio; solo estructura de pagina.
 */
export default function SignUpPage() {
  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-transparent p-6">
      <SignUpForm />
    </main>
  );
}
