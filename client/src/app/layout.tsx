import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/shared/sidebar';
import Image from 'next/image';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'gobierno del estado-Sijan',
  description: 'sijan guarderias',
}; //

/**
 * Layout raíz: se aplica a TODAS las páginas.
 * Es el lugar correcto para poner elementos globales como la Navbar.
 */

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full">
      <body className="min-h-screen flex flex-col antialiased bg-transparent text-gray-900" style={{ fontFamily: 'var(--font-geist-sans)' }}>
        
        {/* --- HEADER SÓLIDO --- */}
        <header className="h-28 bg-[#283C2A] text-white flex items-center px-30 sticky top-0 z-50 shadow-md">
          <div className="flex items-center gap-3">
          
            <Image
                                          src="/FINANZAS CONVIVENCIA BLANCO.png" //imagen optimizada que se encuentra en public
                                          alt="Logo FINANZAS CONVIVENCIA BLANCO"
                                          width={520} 
                                          height={750}
                                     sizes="(max-width: 640px) 520px, 520px"
                                      className="h-auto w-full max-w-[450px] sm:max-w-[450px]"
                                      />
           
            <span className="font-bold text-lg tracking-widest uppercase text-white ">--</span>
          </div> 
        </header>

        <div className="flex flex-1">
          {/* --- SIDEBAR IZQUIERDA --- */}

           {/* --- CONTENEDOR CENTRAL (Main + Footer) --- */}
          <div className="flex-1 flex flex-col md:ml-64">
            
            {/* Contenido de la página */}
            <main className="flex-1 p-6">
              {children}
            </main>

            {/* --- FOOTER SÓLIDO --- */}
            <footer className="w-full bg-[#2D3126] text-white py-6 px-6 mt-auto">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                
                <p className="text-sm opacity-80">
                  ©2020 - Tecnología proporcionada por Agencia de Transformación Digital
                </p>
               {/*<P >ttt</P>*/ } 
                <div className="flex gap-4 text-xs opacity-60">
                  <a href="#" className="hover:underline">Gobierno del Estado de Morelos</a>
                  <a href="#" className="hover:underline">Términos</a>
                  <a href="#" className="hover:underline">Contacto</a>
                </div>
              </div>
            </footer>

          </div>
        </div>
          <Sidebar />

         

      </body>
    </html>
  );
}