import { motion } from "framer-motion";
import { MapPin, Mail, Phone } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-40 pb-32 bg-base min-h-screen">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-6xl md:text-[7vw] font-serif text-primary-dark mb-10 font-light tracking-tight">Contacto</h1>
            <p className="text-xl text-ink-light leading-relaxed mb-16 max-w-md font-light">
              Agende una cita privada en nuestras oficinas para discutir su próximo proyecto residencial o de inversión.
            </p>

            <div className="space-y-12 mb-16">
              <div className="flex items-start gap-6">
                <MapPin className="text-accent shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="font-serif text-2xl text-primary-dark mb-2 font-light">Ubicación</h3>
                  <p className="text-ink-light font-light text-lg">Edificio Xima, Oficina 412<br/>Samborondón, Ecuador</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <Mail className="text-accent shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="font-serif text-2xl text-primary-dark mb-2 font-light">Email</h3>
                  <p className="text-ink-light font-light text-lg">info@jgomezconstructora.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <Phone className="text-accent shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="font-serif text-2xl text-primary-dark mb-2 font-light">Teléfono</h3>
                  <p className="text-ink-light font-light text-lg">+593 99 999 9999</p>
                </div>
              </div>
            </div>

            <a 
              href="https://wa.me/593999999999" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-10 py-5 uppercase tracking-[0.2em] text-xs font-semibold w-full sm:w-auto"
            >
              <span className="relative z-10">Contactar por WhatsApp</span>
              <div className="absolute inset-0 bg-[#128C7E] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            className="bg-white p-10 md:p-16 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100/50"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-3xl font-serif text-primary-dark mb-12 font-light">Solicitar Asesoría Personalizada</h2>
            
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-[10px] uppercase tracking-[0.2em] text-ink-light mb-3 font-semibold">Nombre Completo</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-primary transition-colors bg-transparent text-lg font-light"
                  placeholder="Ej. Juan Pérez"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[10px] uppercase tracking-[0.2em] text-ink-light mb-3 font-semibold">Correo Electrónico</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-primary transition-colors bg-transparent text-lg font-light"
                  placeholder="juan@ejemplo.com"
                />
              </div>

              <div>
                <label htmlFor="type" className="block text-[10px] uppercase tracking-[0.2em] text-ink-light mb-3 font-semibold">Tipo de Proyecto</label>
                <select 
                  id="type" 
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-primary transition-colors bg-transparent text-ink text-lg font-light appearance-none"
                >
                  <option value="">Seleccione una opción</option>
                  <option value="construccion">Construcción de Residencia</option>
                  <option value="inversion">Inversión Inmobiliaria</option>
                  <option value="terreno">Desarrollo de Terreno</option>
                </select>
              </div>

              <div>
                <label htmlFor="budget" className="block text-[10px] uppercase tracking-[0.2em] text-ink-light mb-3 font-semibold">Presupuesto Estimado</label>
                <select 
                  id="budget" 
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-primary transition-colors bg-transparent text-ink text-lg font-light appearance-none"
                >
                  <option value="">Seleccione un rango</option>
                  <option value="500k-1m">$500,000 - $1,000,000</option>
                  <option value="1m-2m">$1,000,000 - $2,000,000</option>
                  <option value="2m+">Más de $2,000,000</option>
                </select>
              </div>

              <div className="pt-8">
                <button 
                  type="submit"
                  className="group relative overflow-hidden w-full bg-primary text-white px-10 py-5 uppercase tracking-[0.2em] text-xs font-semibold"
                >
                  <span className="relative z-10 group-hover:text-white transition-colors duration-500">Enviar Solicitud</span>
                  <div className="absolute inset-0 bg-primary-dark transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                </button>
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
}

