import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function Layout({ children }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const getNavClass = (path) => {
    return location.pathname === path
      ? "text-electric-violet font-bold border-b-2 border-electric-violet pb-1 font-body-md text-body-md"
      : "text-on-surface-variant font-body-md text-body-md hover:text-electric-violet transition-colors duration-300";
  };

  const closeMobile = () => setMenuOpen(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-background/95 backdrop-blur-lg border-b border-glass-border">
        <div className="flex justify-between items-center w-full px-5 md:px-margin-desktop h-16 md:h-24 max-w-container-max mx-auto">
          <Link to="/" className="font-display-lg text-2xl md:text-headline-lg font-bold tracking-tighter text-on-surface" onClick={closeMobile}>
            TurboDocs
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-stack-lg">
            <Link to="/" className={getNavClass("/")}>Home</Link>
            <Link to="/portfolio" className={getNavClass("/portfolio")}>Portfolio</Link>
            <Link to="/team" className={getNavClass("/team")}>Equipa</Link>
            <Link to="/contact" className={getNavClass("/contact")}>Contacto</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/contact" className="hidden md:block">
              <button className="bg-electric-violet text-white px-6 py-2.5 font-label-caps text-label-caps uppercase tracking-widest transition-transform hover:scale-105 active:scale-90">
                Talk to Us
              </button>
            </Link>
            {/* Hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2 rounded"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <span className={`block w-6 h-0.5 bg-on-surface transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-on-surface transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-on-surface transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-screen pb-6' : 'max-h-0'} bg-background border-t border-glass-border`}>
          <div className="flex flex-col px-5 pt-4 gap-5">
            <Link to="/" className={getNavClass("/")} onClick={closeMobile}>Home</Link>
            <Link to="/portfolio" className={getNavClass("/portfolio")} onClick={closeMobile}>Portfolio</Link>
            <Link to="/team" className={getNavClass("/team")} onClick={closeMobile}>Equipa</Link>
            <Link to="/contact" className={getNavClass("/contact")} onClick={closeMobile}>Contacto</Link>
            <Link to="/contact" onClick={closeMobile}>
              <button className="w-full bg-electric-violet text-white py-3 font-label-caps text-label-caps uppercase tracking-widest mt-2">
                Talk to Us
              </button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="min-h-screen">
        {children}
      </main>

      <footer className="bg-surface-container-lowest border-t border-glass-border">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter px-5 md:px-margin-desktop py-16 md:py-section-gap max-w-container-max mx-auto">
          <div className="md:col-span-5">
            <div className="font-display-lg text-2xl md:text-headline-lg text-on-surface uppercase mb-4">TURBODOCS</div>
            <p className="font-body-md text-on-surface-variant max-w-sm mb-6">
              Engenharia de elite para empresas que não aceitam o comum. Líderes em transformação digital e arquitetura de sistemas.
            </p>
            <div className="flex gap-3">
              <a className="w-10 h-10 border border-glass-border flex items-center justify-center hover:bg-electric-violet hover:border-electric-violet transition-all" href="#">
                <span className="material-symbols-outlined text-sm">alternate_email</span>
              </a>
              <a className="w-10 h-10 border border-glass-border flex items-center justify-center hover:bg-electric-violet hover:border-electric-violet transition-all" href="#">
                <span className="material-symbols-outlined text-sm">public</span>
              </a>
            </div>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-label-caps text-label-caps text-on-surface uppercase mb-4">Explorar</h4>
            <ul className="space-y-3 font-body-md text-on-tertiary-container">
              <li><Link className="hover:text-on-surface transition-all duration-200" to="/">Home</Link></li>
              <li><Link className="hover:text-on-surface transition-all duration-200" to="/portfolio">Portfolio</Link></li>
              <li><Link className="hover:text-on-surface transition-all duration-200" to="/team">Equipa</Link></li>
              <li><Link className="hover:text-on-surface transition-all duration-200" to="/contact">Contacto</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-label-caps text-label-caps text-on-surface uppercase mb-4">Social</h4>
            <ul className="space-y-3 font-body-md text-on-tertiary-container">
              <li><a className="hover:text-on-surface transition-all duration-200" href="#">GitHub</a></li>
              <li><a className="hover:text-on-surface transition-all duration-200" href="#">LinkedIn</a></li>
              <li><a className="hover:text-on-surface transition-all duration-200" href="#">Instagram</a></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h4 className="font-label-caps text-label-caps text-on-surface uppercase mb-4">Legal</h4>
            <ul className="space-y-3 font-body-md text-on-tertiary-container">
              <li><a className="hover:text-on-surface transition-all duration-200" href="#">Política de Privacidade</a></li>
              <li><a className="hover:text-on-surface transition-all duration-200" href="#">Termos de Serviço</a></li>
            </ul>
          </div>
          <div className="md:col-span-12 pt-8 border-t border-glass-border mt-4 flex flex-col md:flex-row justify-between items-center font-body-md text-body-md text-on-tertiary-container gap-2">
            <p>© 2026 TurboDocs Engineering. Shaping the digital frontier.</p>
            <p>Powered by Innovation.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
