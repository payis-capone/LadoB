'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contacto" className="py-24 bg-gray-50 dark:bg-[#0a0a0a] border-t border-gray-200 dark:border-gray-800">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest uppercase text-gray-500">Comencemos</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Contáctanos</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-8"
          >
            <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
              ¿Listo para transformar la presencia de tu marca en el punto de venta? Déjanos tus datos o contáctanos directamente.
            </p>
            
            <div className="flex gap-x-4 items-center group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white dark:bg-white dark:text-black shadow-sm group-hover:scale-110 transition-transform">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <dt className="text-sm font-semibold text-gray-500">Correo Electrónico</dt>
                <dd className="text-lg font-bold text-foreground">
                  <a href="mailto:pablorivas@ladob.services" className="hover:text-gray-400 transition-colors">
                    pablorivas@ladob.services
                  </a>
                </dd>
              </div>
            </div>
            
            <div className="flex gap-x-4 items-center group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white dark:bg-white dark:text-black shadow-sm group-hover:scale-110 transition-transform">
                <Phone className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <dt className="text-sm font-semibold text-gray-500">WhatsApp Directo</dt>
                <dd className="text-lg font-bold text-foreground">
                  <a 
                    href="https://wa.me/526621407323" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-gray-400 transition-colors"
                  >
                    +52 (662) 1 40 73 23
                  </a>
                </dd>
              </div>
            </div>
            
            <div className="flex gap-x-4 items-center group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white dark:bg-white dark:text-black shadow-sm group-hover:scale-110 transition-transform">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <dt className="text-sm font-semibold text-gray-500">Ubicación</dt>
                <dd className="text-lg font-bold text-foreground">Sonora, México</dd>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white dark:bg-black rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-800"
          >
            <form action="https://formspree.io/f/xnjgwykp" method="POST" className="flex flex-col gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium leading-6 text-foreground">Nombre completo</label>
                <div className="mt-2">
                  <input type="text" name="name" id="name" className="block w-full rounded-md border-0 py-3 text-foreground shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-black dark:focus:ring-white bg-transparent sm:text-sm sm:leading-6 px-4" placeholder="Tu nombre" />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium leading-6 text-foreground">Correo electrónico</label>
                <div className="mt-2">
                  <input type="email" name="email" id="email" className="block w-full rounded-md border-0 py-3 text-foreground shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-black dark:focus:ring-white bg-transparent sm:text-sm sm:leading-6 px-4" placeholder="hola@ejemplo.com" />
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium leading-6 text-foreground">Mensaje</label>
                <div className="mt-2">
                  <textarea id="message" name="message" rows={4} className="block w-full rounded-md border-0 py-3 text-foreground shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-black dark:focus:ring-white bg-transparent sm:text-sm sm:leading-6 px-4" placeholder="Cuéntanos sobre tu proyecto..."></textarea>
                </div>
              </div>
              
              <button type="submit" className="mt-4 flex w-full items-center justify-center rounded-md bg-black dark:bg-white px-3 py-4 text-sm font-semibold text-white dark:text-black shadow-sm hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-transform">
                Enviar mensaje
                <Send className="ml-2 h-4 w-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
