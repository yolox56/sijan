import LoginForm from '@/components/login/LoginForm';

/**
 * Archivo que se muestra en el navegador para la ruta /login.
 * Si entras a http://localhost:3000/login, este contenido es el que se renderiza.
 */
export default function LoginPage() {
  return (
    <main className="flex min-h-[calc(50vh-50px)] items-center justify-center bg-transparent p-6">
      <LoginForm />
    </main>
  );
}
