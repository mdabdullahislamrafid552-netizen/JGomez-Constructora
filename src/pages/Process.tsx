import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Asesoría",
    description: "Comprendemos su visión, estilo de vida y requerimientos. Realizamos un análisis de viabilidad y selección del terreno ideal dentro de las urbanizaciones más exclusivas."
  },
  {
    number: "02",
    title: "Diseño & Selección",
    description: "Nuestro equipo de arquitectos desarrolla un anteproyecto a medida. Trabajamos en conjunto para la selección de acabados premium, garantizando exclusividad en cada detalle."
  },
  {
    number: "03",
    title: "Construcción",
    description: "Ejecución de obra con los más altos estándares de calidad. Supervisión constante, reportes de avance periódicos y control estricto de cronograma y presupuesto."
  },
  {
    number: "04",
    title: "Entrega",
    description: "Inspección final detallada, entrega de manuales de usuario de la residencia y garantías. Nuestro compromiso continúa post-entrega para asegurar su total satisfacción."
  }
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div className="bg-base min-h-screen pt-40 pb-32" ref={containerRef}>
      <div className="max-w-[90rem] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-32">
          <motion.h1 
            className="text-6xl md:text-[7vw] font-serif text-primary-dark mb-10 font-light tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            Nuestro Proceso
          </motion.h1>
          <motion.p 
            className="text-xl text-ink-light leading-relaxed max-w-2xl mx-auto font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Una metodología estructurada para garantizar que el desarrollo de su residencia sea una experiencia fluida, transparente y de excelencia.
          </motion.p>
        </div>

        {/* Sticky Layout */}
        <div className="relative flex flex-col md:flex-row gap-16 md:gap-24">
          
          {/* Left: Sticky Image / Graphic */}
          <div className="md:w-1/2 md:sticky md:top-40 h-[60vh] md:h-[70vh] overflow-hidden reveal-mask bg-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop" 
              alt="Arquitectura" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
          </div>

          {/* Right: Scrolling Steps */}
          <div className="md:w-1/2 space-y-32 py-12 md:py-32">
            {steps.map((step, index) => (
              <motion.div 
                key={step.number}
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="text-accent font-serif text-8xl md:text-9xl font-light opacity-20 absolute -top-16 -left-8 pointer-events-none select-none">
                  {step.number}
                </div>
                <div className="relative z-10">
                  <h2 className="text-4xl md:text-5xl font-serif text-primary-dark mb-6">{step.title}</h2>
                  <p className="text-ink-light text-lg leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}

