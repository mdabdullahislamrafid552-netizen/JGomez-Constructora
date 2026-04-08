import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Investment() {
  return (
    <div className="pt-40 pb-32 bg-base min-h-screen">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="max-w-5xl mx-auto text-center mb-32">
          <motion.h1 
            className="text-6xl md:text-[7vw] font-serif text-primary-dark mb-10 font-light tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            Inversión y Desarrollo
          </motion.h1>
          <motion.p 
            className="text-2xl md:text-3xl font-serif text-ink-light leading-relaxed font-light text-balance max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Oportunidades exclusivas para inversionistas que buscan seguridad, plusvalía y proyectos de alto nivel en las mejores zonas.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center mb-40">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-primary-dark mb-8 font-light">Seguridad de Inversión</h2>
            <p className="text-ink-light text-lg leading-relaxed mb-10 font-light">
              Entendemos que la inversión inmobiliaria de alta gama requiere certezas. Ofrecemos estructuras legales transparentes, cronogramas de obra estrictos y presupuestos cerrados.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <span className="text-accent mt-1 text-xl">✦</span>
                <span className="text-ink-light text-lg font-light">Auditoría financiera en cada etapa del proyecto.</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-accent mt-1 text-xl">✦</span>
                <span className="text-ink-light text-lg font-light">Garantías de cumplimiento y calidad de materiales.</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-accent mt-1 text-xl">✦</span>
                <span className="text-ink-light text-lg font-light">Asesoría legal y tributaria para estructuración de inversiones.</span>
              </li>
            </ul>
          </motion.div>
          
          <motion.div
            className="aspect-[4/5] bg-gray-200 reveal-mask overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
              alt="Inversión Inmobiliaria" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center mb-32">
          <motion.div
            className="aspect-[4/5] bg-gray-200 order-2 md:order-1 reveal-mask overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <img 
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop" 
              alt="Urbanizaciones Premium" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div
            className="order-1 md:order-2"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-primary-dark mb-8 font-light">Urbanizaciones Premium</h2>
            <p className="text-ink-light text-lg leading-relaxed mb-12 font-light">
              Seleccionamos estratégicamente los terrenos para nuestros desarrollos. Nos enfocamos exclusivamente en urbanizaciones cerradas de alto perfil en Samborondón y zonas de máxima plusvalía.
            </p>
            <h3 className="text-2xl font-serif text-primary mb-6 mt-12 font-light">Desarrollo de Nuevos Terrenos</h3>
            <p className="text-ink-light text-lg leading-relaxed font-light">
              Buscamos constantemente oportunidades de adquisición de macrolotes para el desarrollo de proyectos integrales, aportando nuestra visión arquitectónica desde la concepción del masterplan.
            </p>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div 
          className="bg-primary-dark text-white p-16 md:p-32 text-center mt-40 relative overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif mb-8 font-light">¿Busca invertir en proyectos de alta gama?</h2>
            <p className="text-white/80 text-lg md:text-xl mb-12 max-w-3xl mx-auto font-light">
              Agende una reunión privada con nuestro equipo directivo para conocer nuestro portafolio de inversión actual.
            </p>
            <Link 
              to="/contacto" 
              className="group relative overflow-hidden inline-block bg-white text-primary px-12 py-5 uppercase tracking-[0.2em] text-xs font-semibold"
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-500">Solicitar Reunión</span>
              <div className="absolute inset-0 bg-accent transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

