'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-white dark:bg-black overflow-hidden relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-16 gap-x-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-sm font-bold tracking-widest uppercase text-gray-500">¿Quiénes Somos?</h2>
            <p className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl leading-tight">
              Una agencia <span className="text-gray-400">especializada</span> en conectar marcas con consumidores<span className="text-gray-400">.</span>
            </p>
            <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400 text-balance">
              Desarrollamos soluciones creativas e innovadoras en plataformas estratégicas de marketing y puntos de venta, maximizando la visibilidad y el impacto comercial.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-10 lg:pl-10 border-l border-gray-200 dark:border-gray-800"
          >
            <div className="relative pl-6">
              <div className="absolute left-[-1px] top-0 h-full w-[2px] bg-black dark:bg-white transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
              <h3 className="text-xl font-bold text-foreground">Misión</h3>
              <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                Conectar a marcas con consumidores.
              </p>
            </div>
            
            <div className="relative pl-6">
              <h3 className="text-xl font-bold text-foreground">Visión</h3>
              <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed text-lg text-balance">
                Consolidarnos como la agencia líder de trade marketing en Sonora, expandiendo nuestra innovación y estrategias a nivel nacional e internacional, transformando la manera en que las marcas se comunican y venden en espacios comerciales.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
