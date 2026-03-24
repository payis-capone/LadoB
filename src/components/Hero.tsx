'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const clients = [
  { name: 'La Cubiella', logo: '/lacubiella.png' },
  { name: 'HB Imports México', logo: '/hbimports.png' },
  { name: 'Agave Prohibido', logo: '/agaveprohibido.png' },
  { name: 'Expogan Sonora', logo: '/expogan.png' },
];

export default function Hero() {
  return (
    <div className="relative isolate pt-24 pb-48 bg-black overflow-hidden min-h-[100dvh] flex flex-col justify-center">
      {/* Background Decorative Gradient */}
      <div 
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" 
        aria-hidden="true"
      >
        <div 
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#333333] to-[#999999] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" 
          style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl leading-tight"
          >
            Conectamos marcas con <span className="text-gray-400">consumidores</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="mt-6 text-lg leading-8 text-gray-300"
          >
            Desarrollamos soluciones creativas e innovadoras que conectan marcas con consumidores en puntos de venta, maximizando la visibilidad y el impacto comercial en plataformas estratégicas.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="mt-10 flex items-center justify-center gap-x-6"
          >
            <a 
              href="#contacto" 
              className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-black shadow-sm hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all transform hover:scale-105"
            >
              Comienza tu proyecto
            </a>
            <a href="#servicios" className="text-sm font-semibold leading-6 text-white hover:text-gray-300 transition-colors">
              Explora servicios <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Infinite Client Ticker directly replicating a stock exchange tape */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute bottom-10 w-full overflow-hidden whitespace-nowrap"
      >
        <div className="flex border-y border-white/10 bg-white/5 backdrop-blur-sm py-4 overflow-hidden w-full group">
          {/* Ticker Content duplicated for smooth infinite scroll effect */}
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex space-x-16 px-16 animate-scroll shrink-0 items-center justify-around group-hover:[animation-play-state:paused] min-w-full">
              {clients.map((client) => (
                <div key={client.name} className="flex items-center space-x-6">
                  <span className="text-white/60 font-semibold tracking-widest uppercase text-xl md:text-2xl whitespace-nowrap">
                    {client.name}
                  </span>
                  <div className="relative h-10 w-24">
                    <Image 
                      src={client.logo} 
                      alt={client.name} 
                      fill 
                      className="object-contain" 
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
