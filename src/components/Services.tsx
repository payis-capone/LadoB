'use client';

import { motion } from 'framer-motion';
import { Store, Megaphone, PenTool, LayoutTemplate } from 'lucide-react';

const services = [
  {
    title: 'Trade Marketing',
    description: 'Visibilidad exterior, equipo de transporte, in-store, cabeceras, y material POP.',
    icon: Store,
  },
  {
    title: 'Marketing Digital',
    description: 'Manejo de redes sociales, calendarización estratégica y ejecución de campañas.',
    icon: Megaphone,
  },
  {
    title: 'Branding & Diseño',
    description: 'Rebranding corporativo, creación de contenido gráfico y diseño de marca.',
    icon: PenTool,
  },
  {
    title: 'Comercialización',
    description: 'Venta de espacios publicitarios y creación de paquetes para eventos premium.',
    icon: LayoutTemplate,
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-gray-50 dark:bg-[#0a0a0a]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-bold tracking-widest uppercase text-gray-500">¿Qué Hacemos?</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Nuestros Servicios</p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={service.title} 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col group"
                >
                  <dt className="flex items-center gap-x-3 text-xl font-bold font-sans text-foreground">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white dark:bg-white dark:text-black group-hover:scale-110 transition-transform shadow-lg">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                  </dt>
                  <dd className="mt-6 flex flex-auto flex-col text-base leading-relaxed text-gray-600 dark:text-gray-400">
                    <p className="flex-auto group-hover:text-black dark:group-hover:text-white transition-colors">{service.title}</p>
                    <p className="mt-2 text-sm text-gray-500 lg:line-clamp-3 group-hover:line-clamp-none transition-all">{service.description}</p>
                  </dd>
                </motion.div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
