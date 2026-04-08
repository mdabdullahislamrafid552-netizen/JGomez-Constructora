import { Link, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import { cn } from "../lib/utils";

const navLinks = [
  { name: "Inicio", path: "/" },
  { name: "Proyectos", path: "/proyectos" },
  { name: "Sobre Nosotros", path: "/sobre-nosotros" },
  { name: "Inversión", path: "/inversion" },
  { name: "Proceso", path: "/proceso" },
  { name: "Contacto", path: "/contacto" },
];

export function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-base">
      <div className="noise-overlay" />
      
      {/* Header */}
      <header
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-500",
          isScrolled
            ? "bg-white/80 backdrop-blur-xl shadow-sm py-2"
            : "bg-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center z-50"
          >
            <img 
              src="https://i.imgur.com/QQkgidx.png" 
              alt="JGomez Constructora" 
              className={cn(
                "w-auto transition-all duration-500 object-contain drop-shadow-lg",
                isScrolled ? "h-16 md:h-20" : "h-20 md:h-28"
              )}
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:text-accent relative group drop-shadow-md",
                  isScrolled || location.pathname !== "/"
                    ? "text-ink-light"
                    : "text-white/90"
                )}
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={cn("transition-colors duration-500", isScrolled || location.pathname !== "/" ? "text-ink" : "text-white")} size={32} />
            ) : (
              <Menu className={cn("transition-colors duration-500", isScrolled || location.pathname !== "/" ? "text-ink" : "text-white")} size={32} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-primary pt-40 px-6 flex flex-col"
          >
            <nav className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                >
                  <Link
                    to={link.path}
                    className="font-serif text-4xl text-white/90 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-primary-dark text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-16">
          <div>
            <img 
              src="https://i.imgur.com/QQkgidx.png" 
              alt="JGomez Constructora" 
              className="h-24 w-auto object-contain mb-8 brightness-0 invert opacity-90"
              referrerPolicy="no-referrer"
            />
            <p className="text-white/60 text-sm leading-relaxed max-w-xs font-light">
              Desarrollamos residencias de alta gama. Diseño, calidad y confianza en cada proyecto.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold mb-8 text-accent">Navegación</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/60 hover:text-white transition-colors text-sm font-light">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold mb-8 text-accent">Contacto</h4>
            <address className="not-italic text-white/60 text-sm space-y-4 font-light">
              <p>Edificio Xima, Of 412</p>
              <p>Samborondón, Ecuador</p>
              <p className="hover:text-white transition-colors cursor-pointer">info@jgomezconstructora.com</p>
            </address>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-white/40 text-xs font-light">
          <p>&copy; {new Date().getFullYear()} JGomez Constructora S.A. Todos los derechos reservados.</p>
          <p className="mt-4 md:mt-0 uppercase tracking-widest">Diseño Exclusivo</p>
        </div>
      </footer>
    </div>
  );
}
