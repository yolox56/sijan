'use client'; // Indica que este componente se renderiza en el cliente (browser) y no en el servidor.
import Link from 'next/link'; // nos permite navegar entre páginas sin recargar toda la app, aprovechando el routing de Next.js.
import React, { useState } from 'react';
/**
 * Barra de navegación compartida por toda la aplicación.
 * Se incluye en el layout raíz para que aparezca en todas las páginas.
 */
// Importamos iconos para las opciones
import { Home, Users, LogIn, UserPlus, Menu, X } from 'lucide-react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  // Función para cerrar el menú al hacer clic en un link
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* 1. BOTÓN HAMBURGUESA: 
          Subimos el z-index a z-[70] para que esté por encima del Header (que suele ser z-50) 
          y quitamos 'md:hidden' para que se vea en computadoras. */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-5 left-4 z-[70] p-6 rounded-xl bg-[#283C2A] text-white shadow-lg transition-transform hover:scale-110"
      >
        {isOpen ? <X className="scale-125" size={28} /> : <Menu className="scale-125" size={28} />}
      </button>

      {/* 2. OVERLAY: 
          Ahora también quitamos 'md:hidden' para que al abrirse en PC el fondo se oscurezca. */}
      <div 
        className={`fixed inset-0 z-[55] bg-black/50 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={closeMenu}
      />
      {/* 3. SIDEBAR:*/}
       
      <aside className={`
        fixed top-0 left-0 z-[60] h-screen w-65 bg-[#283C2A] text-white p-6 
        transition-transform duration-300 ease-in-out shadow-2xl
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        
        <div className="flex flex-col h-full">
          {/* Logo - Añadimos margen superior para que no lo tape el botón si es necesario */}
          <div className="mb-10 px-2 mt-25 top-20">
            <span className="text-xl font-bold tracking-wider ">sijan guarderiasssss</span>
          </div>

          <nav className="flex flex-col gap-y-2">
            <SidebarItem href="/" icon={<Home size={20} />} label="Inicio" onClick={closeMenu} />
            <SidebarItem href="/usuarios" icon={<Users size={20} />} label="Usuarios" onClick={closeMenu} />
            <div className="my-4 border-t border-white/20" />
            <SidebarItem href="/login" icon={<LogIn size={20} />} label="Login" onClick={closeMenu} />
            <SidebarItem href="/sign_up" icon={<UserPlus size={20} />} label="Sign Up" onClick={closeMenu} />
          </nav>
        </div>
      </aside>
    </>
  );
}

function SidebarItem({ href, icon, label, onClick }) {
  return (
    <Link 
      href={href} 
      onClick={onClick}
      className="flex items-center gap-x-3 p-3 rounded-lg hover:bg-white/10 transition-all group"
    >
      <span className="text-white/70 group-hover:text-white group-hover:scale-110 transition-transform">
        {icon}
      </span>
      <span className="font-medium">{label}</span>
    </Link>
  );
}