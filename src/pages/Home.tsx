import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
};

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const titleWords = "Desarrollamos Residencias de Alta Gama".split(" ");

  return (
    <div>
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-start overflow-hidden bg-ink">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y, opacity }}
        >
          <img
            src="https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/632915505_897798396331686_5273284166946974375_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzgzMjcwMTE5NDcyOTM5ODU3Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE2MDB4MTYwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=sD1iK3WrpgMQ7kNvwEf5kdr&_nc_oc=Adq7TLrZlaW7oToGd82TADOnMKAThlZA72oGAqzJwfESmFPDg9kSKq4M7yshX3A6iEY&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=0FbjoiNbrBrL2KSIfFVt2Q&_nc_ss=7a32e&oh=00_Af3b3_iBRMcJdlEJZTD7GqWX4_tp89f7uz68Yd1-gxr-3Q&oe=69DC25BB"
            alt="Luxury Home"
            className="w-full h-full object-cover opacity-90"
            referrerPolicy="no-referrer"
          />
          {/* Subtle gradient overlay to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent pointer-events-none" />
        </motion.div>
        
        <div className="relative z-10 text-left px-6 lg:px-12 max-w-[90rem] mx-auto mt-20 w-full pointer-events-none">
          <div className="max-w-4xl">
            <div className="overflow-hidden mb-8">
              <h1 className="text-white text-6xl md:text-[8vw] font-serif font-light leading-[0.9] tracking-tight text-balance drop-shadow-2xl">
                {titleWords.map((word, i) => (
                  <motion.span
                    key={i}
                    className="inline-block mr-[2vw] last:mr-0"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ 
                      duration: 1.2, 
                      delay: 0.2 + i * 0.1, 
                      ease: [0.16, 1, 0.3, 1] 
                    }}
                  >
                    {word === "Residencias" ? <em className="font-serif italic text-accent">{word}</em> : word}
                  </motion.span>
                ))}
              </h1>
            </div>
            
            <motion.p 
              className="text-white/90 text-lg md:text-2xl font-light mb-12 tracking-widest uppercase text-sm drop-shadow-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 1.2, ease: "easeOut" }}
            >
              Diseño, calidad y confianza en cada proyecto
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row items-start justify-start gap-6 pointer-events-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 1.5 }}
            >
              <Link 
                to="/proyectos" 
                className="group relative overflow-hidden bg-white text-primary px-10 py-5 uppercase tracking-[0.2em] text-xs font-semibold w-full sm:w-auto shadow-xl"
              >
                <span className="relative z-10 group-hover:text-white transition-colors duration-500">Ver Proyectos</span>
                <div className="absolute inset-0 bg-primary transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-12 flex flex-col items-center gap-2 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <span className="text-white/50 text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
            <motion.div 
              className="w-full h-full bg-white origin-top"
              animate={{ scaleY: [0, 1, 0], translateY: ['-100%', '0%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="py-40 bg-base px-6 relative">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2 
            className="text-accent text-xs uppercase tracking-[0.3em] font-semibold mb-12"
            {...fadeIn}
          >
            Nuestra Filosofía
          </motion.h2>
          <motion.h3 
            className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary-dark leading-[1.1] mb-12 text-balance"
            {...fadeIn}
          >
            Construimos más que casas; desarrollamos <em className="italic text-primary">patrimonios</em> de alto valor.
          </motion.h3>
          <motion.p 
            className="text-ink-light text-xl md:text-2xl font-light leading-relaxed max-w-3xl mx-auto"
            {...fadeIn}
          >
            Como promotores y constructores, garantizamos un control absoluto sobre la calidad, la transparencia en la inversión y la responsabilidad en cada detalle arquitectónico.
          </motion.p>
        </div>
      </section>

      {/* Featured Projects (Visual First) */}
      <section className="py-32 bg-white relative">
        <div className="max-w-[90rem] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <motion.div {...fadeIn}>
              <h2 className="text-5xl md:text-7xl font-serif text-primary-dark mb-6">Proyectos<br/>Destacados</h2>
              <p className="text-ink-light text-lg max-w-md font-light">Residencias que redefinen el estándar de lujo en Samborondón.</p>
            </motion.div>
            <motion.div {...fadeIn}>
              <Link to="/proyectos" className="group flex items-center gap-4 text-primary hover:text-accent transition-colors uppercase tracking-[0.2em] text-xs font-semibold">
                Ver Todos 
                <span className="w-12 h-[1px] bg-primary group-hover:bg-accent transition-colors relative">
                  <ArrowRight size={14} className="absolute -right-1 -top-[6px]" />
                </span>
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
            {/* Project 1 */}
            <motion.div 
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="overflow-hidden mb-8 aspect-[3/4] md:aspect-[4/5] reveal-mask">
                <img 
                  src="https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/658373201_931807186264140_1751357678198343637_n.jpg?stp=dst-jpg_e35_p1080x1080_tt6&_nc_cat=104&ig_cache_key=Mzg2MzE1Njg0ODM2NjU0NjI2NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE5NjF4MjA0OC5zZHIuQzMifQ%3D%3D&_nc_ohc=qr4lqa36V_IQ7kNvwGbQt7g&_nc_oc=Adqusjt4JgW54MvxQD-5fNQ00qhRzJZrf2hqcQLxSPjRVpE4WObr1KKRocXFm9tuiAE&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=MOyrNcMXnJhFSDyosxvTTQ&_nc_ss=7a32e&oh=00_Af28Q4i73T6rUqzavG-kG3EG_lGo9q_U_q6CpbsmH5rLGQ&oe=69DC0939" 
                  alt="Villa Samborondón" 
                  className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-serif text-primary-dark mb-3">Villa Mocolí</h3>
                  <p className="text-ink-light text-sm tracking-[0.1em] uppercase">Isla Mocolí, Samborondón</p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-accent border border-accent/30 px-4 py-2">Terminado</span>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div 
              className="group cursor-pointer md:mt-40"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="overflow-hidden mb-8 aspect-[3/4] md:aspect-[4/5] reveal-mask">
                <img 
                  src="https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/640957796_904481438996715_3054823654082678446_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=MzgzNzc3NDcyMDMyNjAxMzkyOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEyODd4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=YqFDO2NxrJ8Q7kNvwGFkUUr&_nc_oc=Adp66UUiLszxz0ctOOyCJE9JSv2BcLqYuv8bvgDstbPpYlQDL9Ppl3TQ3k3sLm8IayQ&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=0FbjoiNbrBrL2KSIfFVt2Q&_nc_ss=7a32e&oh=00_Af3dINfBn9AO5QPovW4VrxjuG8VlbG4OzzTa_lkkrQekFQ&oe=69DC1E89" 
                  alt="Residencia EntreRíos" 
                  className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-serif text-primary-dark mb-3">Residencia Lagos</h3>
                  <p className="text-ink-light text-sm tracking-[0.1em] uppercase">Lagos de Batán, Samborondón</p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-primary border border-primary/30 px-4 py-2">En Desarrollo</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-40 bg-primary-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />
        
        <div className="max-w-[90rem] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-7xl md:text-[8rem] font-serif font-light mb-8 leading-none">35<span className="text-accent">+</span></h2>
            <p className="text-2xl md:text-3xl font-light text-white/80 mb-12 leading-relaxed text-balance">
              Años de experiencia combinada en el sector inmobiliario y de construcción.
            </p>
            <Link 
              to="/sobre-nosotros" 
              className="group inline-flex items-center gap-4 text-accent hover:text-white transition-colors uppercase tracking-[0.2em] text-xs font-semibold"
            >
              Conoce Nuestra Historia
              <span className="w-12 h-[1px] bg-accent group-hover:bg-white transition-colors relative">
                <ArrowRight size={14} className="absolute -right-1 -top-[6px]" />
              </span>
            </Link>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 lg:gap-16">
            {[
              { title: "100%", desc: "Garantía de Calidad" },
              { title: "Premium", desc: "Ubicaciones" },
              { title: "Integral", desc: "Promotor & Constructor" },
              { title: "Alta Gama", desc: "Acabados" }
            ].map((stat, i) => (
              <motion.div 
                key={stat.title}
                className="border-l border-white/20 pl-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="text-4xl md:text-5xl font-serif mb-4 font-light">{stat.title}</div>
                <div className="text-xs text-white/50 uppercase tracking-[0.2em]">{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

