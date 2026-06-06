import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

const LogoSVG = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 stroke-primary fill-none stroke-[1.5]" strokeLinecap="round" strokeLinejoin="round">
    {/* House outer contour */}
    <path d="M50 15 L18 43 V85 H82 V43 Z" />
    {/* Second offset house layer */}
    <path d="M50 25 L28 44 V80 H72 V44 Z" opacity="0.6" />
    {/* Trunk */}
    <path d="M50 80 V55" />
    {/* Root lines */}
    <path d="M50 80 C40 82, 35 85, 30 87" />
    <path d="M50 80 C60 82, 65 85, 70 87" />
    {/* Branches */}
    <path d="M50 68 C40 64, 32 55, 35 48" />
    <path d="M50 60 C60 56, 68 48, 65 40" />
    <path d="M50 55 C42 45, 45 35, 52 35" />
  </svg>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { site, user } = useSiteUser();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/propiedades', label: 'Propiedades' },
    { href: '/mapa', label: 'Ver Mapa' },
    { href: '/solicita-inmueble', label: 'Búsqueda Inteligente' },
  ];

  const whatsappUrl = user?.telefono_usuario
    ? `https://wa.me/${user.telefono_usuario.replace(/\D/g, '')}?text=${encodeURIComponent('Hola, me gustaría recibir más información sobre sus propiedades.')}`
    : '#';

  return (
    <>
      <header
        className={`fixed top-4 left-4 right-4 md:left-8 md:right-8 lg:left-12 lg:right-12 z-50 transition-all duration-500 rounded-full border border-primary/10 ${
          isScrolled 
            ? 'bg-white/70 backdrop-blur-xl py-3 px-6 shadow-[0_8px_32px_rgba(63,77,43,0.06)]' 
            : 'bg-white/45 backdrop-blur-md py-4 px-6 md:px-8'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo & Brand Name */}
          <Link to="/" className="flex items-center gap-2 group">
            <LogoSVG />
            <div className="flex flex-col">
              <span className="font-serif text-lg leading-none tracking-widest font-semibold text-primary">
                {site?.site_name?.toUpperCase().replace('INMOBILIARIA', '').trim() || 'AGENCIA'}
              </span>
              <span className="font-sans text-[8px] leading-none tracking-[0.25em] text-muted uppercase mt-0.5">
                Inmobiliaria
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-[11px] uppercase tracking-widest font-medium transition-colors hover:text-primary ${
                    isActive ? 'text-primary border-b border-primary/30 pb-0.5' : 'text-foreground/70'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Button (Desktop) */}
          <div className="hidden md:block">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white text-[11px] uppercase tracking-widest font-semibold px-5 py-2.5 rounded-full transition-all hover:scale-[1.02] shadow-[0_4px_12px_rgba(76,94,50,0.15)]"
            >
              <Phone className="w-3.5 h-3.5" />
              Contacto
            </a>
          </div>

          {/* Mobile Menu Toggle button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-primary hover:bg-primary/5 rounded-full transition-colors"
            aria-label="Abrir menú"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Backdrop for mobile drawer */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300"
        />
      )}

      {/* Mobile Slide-out Drawer */}
      <div
        className={`fixed inset-y-0 right-0 w-[290px] max-w-full z-[60] bg-surface/95 backdrop-blur-2xl border-l border-primary/10 shadow-2xl p-8 flex flex-col justify-between transition-transform duration-300 ease-out transform ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-8">
          <div className="flex justify-between items-center">
            {/* Drawer Logo */}
            <div className="flex items-center gap-2">
              <LogoSVG />
              <div className="flex flex-col">
                <span className="font-serif text-md leading-none tracking-widest font-semibold text-primary">
                  AGENCIA
                </span>
                <span className="font-sans text-[7px] leading-none tracking-[0.25em] text-muted uppercase">
                  Inmobiliaria
                </span>
              </div>
            </div>
            {/* Close Button */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-primary hover:bg-primary/5 rounded-full transition-colors"
              aria-label="Cerrar menú"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Links */}
          <nav className="flex flex-col gap-5 mt-4">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`font-serif text-lg transition-colors hover:text-primary ${
                    isActive ? 'text-primary pl-2 border-l-2 border-primary/50' : 'text-foreground/80'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer info in Mobile Drawer */}
        <div className="flex flex-col gap-4 border-t border-primary/10 pt-6">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/95 text-white text-[11px] uppercase tracking-widest font-semibold py-3 px-4 rounded-full transition-all w-full text-center"
          >
            <Phone className="w-3.5 h-3.5" />
            WhatsApp Asesor
          </a>
          <span className="text-[10px] text-center text-muted tracking-wider">
            {user?.email_usuario || 'contacto@rootinmobiliaria.com'}
          </span>
        </div>
      </div>
    </>
  );
};

export default Navbar;
