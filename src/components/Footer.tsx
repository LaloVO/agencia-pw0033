import { Link } from 'react-router-dom';
import { useSiteUser } from '@/hooks/useSiteUser';

const LogoSVG = () => (
  <svg viewBox="0 0 100 100" className="w-10 h-10 stroke-primary fill-none stroke-[1.2]" strokeLinecap="round" strokeLinejoin="round">
    <path d="M50 15 L18 43 V85 H82 V43 Z" />
    <path d="M50 80 V55" />
    <path d="M50 80 C40 82, 35 85, 30 87" />
    <path d="M50 80 C60 82, 65 85, 70 87" />
    <path d="M50 68 C40 64, 32 55, 35 48" />
    <path d="M50 60 C60 56, 68 48, 65 40" />
    <path d="M50 55 C42 45, 45 35, 52 35" />
  </svg>
);

const Footer = () => {
  const { site, user } = useSiteUser();
  const currentYear = new Date().getFullYear();

  const brandName = site?.site_name || 'ROOT Inmobiliaria';

  return (
    <footer className="pt-24 pb-12 px-6 md:px-12 border-t border-primary/10 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand & Slogan Column */}
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-3">
              <LogoSVG />
              <div className="flex flex-col">
                <span className="font-serif text-xl leading-none tracking-widest font-semibold text-primary">
                  {brandName.toUpperCase().replace('INMOBILIARIA', '').trim()}
                </span>
                <span className="font-sans text-[9px] leading-none tracking-[0.25em] text-muted uppercase mt-0.5">
                  Inmobiliaria
                </span>
              </div>
            </div>
            <p className="font-script text-2xl text-primary/80 mt-2 rotate-[-2deg] origin-left">
              Amo mis raíces
            </p>
            <p className="font-sans text-xs text-muted-foreground max-w-xs mt-2 leading-relaxed">
              Encontrando espacios con alma, cimientos firmes e historias por escribir.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col md:items-center gap-4">
            <h4 className="font-serif text-sm uppercase tracking-wider text-primary font-medium">Navegación</h4>
            <div className="flex flex-col gap-2.5 text-xs tracking-widest uppercase font-sans font-medium">
              <Link to="/" className="hover:text-primary transition-colors text-foreground/75">
                Inicio
              </Link>
              <Link to="/propiedades" className="hover:text-primary transition-colors text-foreground/75">
                Propiedades
              </Link>
              <Link to="/mapa" className="hover:text-primary transition-colors text-foreground/75">
                Explorar Mapa
              </Link>
              <Link to="/solicita-inmueble" className="hover:text-primary transition-colors text-foreground/75">
                Búsqueda Inteligente
              </Link>
            </div>
          </div>

          {/* Agent Info Column */}
          <div className="flex flex-col md:items-end gap-4">
            <h4 className="font-serif text-sm uppercase tracking-wider text-primary font-medium">Contacto</h4>
            <div className="flex flex-col gap-2 md:items-end text-xs font-sans text-muted-foreground leading-relaxed">
              {user?.nombre_usuario && (
                <span className="font-medium text-foreground text-sm font-serif">{user.nombre_usuario}</span>
              )}
              {user?.telefono_usuario && (
                <a href={`tel:${user.telefono_usuario}`} className="hover:text-primary transition-colors">
                  {user.telefono_usuario}
                </a>
              )}
              {user?.email_usuario && (
                <a href={`mailto:${user.email_usuario}`} className="hover:text-primary transition-colors">
                  {user.email_usuario}
                </a>
              )}
              <div className="flex gap-4 mt-2">
                <a 
                  href="https://www.instagram.com/root.inmobiliaria/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors uppercase tracking-widest text-[10px]"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary/10 text-[9px] text-muted-foreground uppercase tracking-widest flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>© {currentYear} {brandName}. TODOS LOS DERECHOS RESERVADOS.</span>
          <span>Desarrollado con exclusividad para CBF</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
