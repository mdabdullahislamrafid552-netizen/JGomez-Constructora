import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="pt-40 pb-32 bg-base min-h-screen">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-12">
        
        {/* Intro */}
        <div className="max-w-5xl mx-auto text-center mb-32">
          <motion.h1 
            className="text-6xl md:text-[7vw] font-serif text-primary-dark mb-12 font-light tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            Sobre Nosotros
          </motion.h1>
          <motion.p 
            className="text-2xl md:text-4xl font-serif text-ink-light leading-relaxed font-light text-balance"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            "JGomez Constructora nace en 2021 como una promotora y constructora enfocada en el desarrollo de viviendas de alta gama."
          </motion.p>
        </div>

        {/* Key Points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-40">
          <motion.div 
            className="border-t border-primary/20 pt-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-6xl font-serif text-primary mb-6 font-light">35+</h3>
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-ink mb-4">Años de Experiencia</p>
            <p className="text-ink-light text-sm leading-relaxed font-light">Trayectoria combinada en el sector inmobiliario, garantizando conocimiento profundo del mercado.</p>
          </motion.div>
          
          <motion.div 
            className="border-t border-primary/20 pt-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-6xl font-serif text-primary mb-6 font-light">Calidad</h3>
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-ink mb-4">Enfoque y Transparencia</p>
            <p className="text-ink-light text-sm leading-relaxed font-light">Materiales de primera línea y procesos constructivos auditados para la tranquilidad del cliente.</p>
          </motion.div>

          <motion.div 
            className="border-t border-primary/20 pt-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-6xl font-serif text-primary mb-6 font-light">Garantía</h3>
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-ink mb-4">Para Inversionistas</p>
            <p className="text-ink-light text-sm leading-relaxed font-light">Estructuras legales y financieras sólidas que protegen el capital de nuestros socios y clientes.</p>
          </motion.div>
        </div>

        {/* Leadership & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            className="reveal-mask overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <img 
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop" 
              alt="Oficina JGomez" 
              className="w-full aspect-[4/5] object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-16">
              <h2 className="text-xs uppercase tracking-[0.3em] font-semibold text-accent mb-6">Liderazgo</h2>
              <h3 className="text-5xl font-serif text-primary-dark mb-4 font-light">Ing. José Gómez Bucaram</h3>
              <p className="text-ink-light uppercase tracking-[0.2em] text-xs mb-8 font-semibold">Gerente General</p>
              <p className="text-ink-light text-lg leading-relaxed font-light">
                Con una visión clara hacia la excelencia, lidera un equipo multidisciplinario enfocado en superar las expectativas del mercado de lujo en Ecuador.
              </p>
            </div>

            <div>
              <h2 className="text-xs uppercase tracking-[0.3em] font-semibold text-accent mb-6">Visión</h2>
              <h3 className="text-4xl font-serif text-primary-dark mb-8 font-light">Crecimiento Continuo</h3>
              <p className="text-ink-light text-lg leading-relaxed mb-6 font-light">
                Nuestra meta a mediano plazo es la expansión hacia proyectos verticales de alta gama, manteniendo los estándares de exclusividad y diseño que nos caracterizan.
              </p>
              <p className="text-ink-light text-lg leading-relaxed font-light">
                Buscamos redefinir el skyline de las zonas más exclusivas, aportando valor arquitectónico y plusvalía a la ciudad.
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}

