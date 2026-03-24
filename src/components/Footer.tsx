'use client';

import { Instagram, Linkedin, Facebook } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black text-white relative border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
        <div className="flex justify-center space-x-6 md:order-2">
          <Link href="#" className="text-gray-400 hover:text-white transition-colors">
            <span className="sr-only">Instagram</span>
            <Instagram className="h-6 w-6" aria-hidden="true" />
          </Link>
          <Link href="#" className="text-gray-400 hover:text-white transition-colors">
            <span className="sr-only">LinkedIn</span>
            <Linkedin className="h-6 w-6" aria-hidden="true" />
          </Link>
          <Link href="#" className="text-gray-400 hover:text-white transition-colors">
            <span className="sr-only">Facebook</span>
            <Facebook className="h-6 w-6" aria-hidden="true" />
          </Link>
        </div>
        
        <div className="mt-8 md:order-1 md:mt-0">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-4 md:mb-0">
            {/* Logo de Lado B recortado */}
            <div className="flex items-center overflow-hidden h-10 w-32 relative">
              <img 
                src="/logo.png" 
                alt="Lado B Logo" 
                className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-auto brightness-0 invert" 
              />
            </div>
          </div>
          <p className="mt-2 text-center text-xs leading-5 text-gray-400 md:text-left">
            &copy; {new Date().getFullYear()} Lado B Services. Todos los derechos reservados. Sonora, México.
          </p>
        </div>
      </div>
    </footer>
  );
}
