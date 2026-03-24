'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const portfolio = [
  {
    client: 'La Cubiella',
    description: 'Empresa líder en la venta de vinos y licores en el noroeste de México.',
    work: 'Desarrollamos y comercializamos visibilidad en exteriores, equipos de transporte, in-store, cabeceras, y programas de impulso de venta con material POP. Manejo integral de redes sociales, calendarización de marketing y ejecución estratégica.',
    image: '/lacubiella.png',
  },
  {
    client: 'HB Imports México',
    description: 'Empresa líder en importación de vinos del mundo.',
    work: 'Desarrollamos rebranding completo de la marca. Creación de contenido gráfico, diseño continuo y ejecución de estrategias visuales.',
    image: '/hbimports.png',
  },
  {
    client: 'Agave Prohibido Brands',
    description: 'Empresa mexicana dedicada a la creación y comercialización de destilados y vinos con identidad regional.',
    work: 'Desarrolla marcas propias de alto valor como Bacanora Aguamiel, Bacanora 100 Pueblos y vinos Décima, enfocadas en calidad, origen y proyección internacional.',
    image: '/agaveprohibido.png',
  },
  {
    client: 'Expogan Sonora',
    description: 'La Expogan Sonora es una de las ferias más grandes y tradicionales del norte de México, celebrada cada año en Hermosillo, Sonora. Es un evento que mezcla lo ganadero, cultural, musical y recreativo, atrayendo a miles de visitantes de todo el estado y regiones cercanas.',
    work: 'Desarrollamos comercialización y estrategia de venta para paquetes de publicidad tanto dentro como fuera de las instalaciones de la feria.',
    image: '/expogan.png',
  },
];

export default function Portfolio() {
  return (
    <section id="portafolio" className="py-24 bg-white dark:bg-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest uppercase text-gray-500">Casos de Éxito</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Nuestro Portafolio</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {portfolio.map((item, index) => (
            <motion.div 
              key={item.client}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-zinc-900 border border-black/5 dark:border-white/5 flex flex-col"
            >
              <div className="bg-white relative overflow-hidden h-64 p-8 flex items-center justify-center">
                <div className="relative w-full h-full transition-transform duration-500 group-hover:scale-105">
                  <Image 
                    src={item.image} 
                    alt={item.client} 
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-foreground mb-3 tracking-tight">
                  {item.client}
                </h3>
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wide">
                  {item.description}
                </p>
                <div className="mt-auto pt-4">
                  <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
                    {item.work}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
