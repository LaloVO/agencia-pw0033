import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, LayoutGrid, TreePine } from 'lucide-react';
import { useProperties } from '@/hooks/useProperties';
import PropertyCard from '../PropertyCard';

const AgentFeaturedBento = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { properties, isLoading } = useProperties({ limit: 6 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Filter properties that have images and coordinates if possible
  const displayProperties = properties.slice(0, 3);

  return (
    <section 
      ref={sectionRef}
      className="py-24 px-6 md:px-12 lg:px-20 bg-transparent border-t border-primary/10 relative z-10"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="text-left">
            <h2 className={`font-serif text-3xl md:text-4xl text-foreground font-semibold leading-tight transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              Colección de <span className="italic font-light text-primary/80">propiedades selectas.</span>
            </h2>
            <p className={`font-sans text-sm text-muted-foreground mt-3 leading-relaxed transition-all duration-1000 delay-150 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              Terrenos campestres, casas campestres y lotes premium listos para escriturar.
            </p>
          </div>

          <Link
            to="/propiedades"
            className={`group inline-flex items-center gap-2 bg-white/50 backdrop-blur border border-primary/10 hover:border-primary/30 text-primary text-[10px] uppercase tracking-widest font-semibold px-6 py-3 rounded-full shadow-sm transition-all duration-300 hover:scale-[1.02] ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span>Ver Catálogo Completo</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Loading State Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[550px] animate-pulse">
            <div className="lg:col-span-2 bg-primary/5 rounded-[2rem] border border-primary/5 h-full" />
            <div className="flex flex-col gap-6 h-full">
              <div className="flex-1 bg-primary/5 rounded-[2rem] border border-primary/5" />
              <div className="flex-1 bg-primary/5 rounded-[2rem] border border-primary/5" />
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && displayProperties.length === 0 && (
          <div className="bg-white/40 backdrop-blur border border-white/60 p-12 rounded-[2rem] text-center flex flex-col items-center justify-center gap-4 min-h-[300px]">
            <LayoutGrid className="w-10 h-10 text-primary/40" />
            <h3 className="font-serif text-xl text-foreground font-semibold">Catálogo en actualización</h3>
            <p className="font-sans text-xs md:text-sm text-muted-foreground max-w-sm">
              Estamos integrando nuevas oportunidades campestres con facilidades de pago. Por favor contacta a nuestro asesor para detalles directos.
            </p>
            <Link 
              to="/solicita-inmueble" 
              className="mt-2 inline-flex items-center gap-2 bg-primary text-white text-[11px] uppercase tracking-widest font-semibold px-6 py-3 rounded-full hover:bg-primary/95 transition-all shadow-sm"
            >
              Registrar Solicitud
            </Link>
          </div>
        )}

        {/* Bento Grid Content */}
        {!isLoading && displayProperties.length > 0 && (
          <div className={`grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto lg:h-[550px] transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}>
            
            {/* Main Dominant Bento Card (col-span-2 row-span-2 in large) */}
            <div className="lg:col-span-2 h-[350px] lg:h-full">
              <PropertyCard property={displayProperties[0]} variant="bento" />
            </div>

            {/* Smaller Bento Cards */}
            <div className="flex flex-col gap-6 h-auto lg:h-full">
              {displayProperties.slice(1, 3).map((prop) => (
                <div key={prop.id} className="h-[250px] lg:h-1/2">
                  <PropertyCard property={prop} variant="bento" />
                </div>
              ))}
              
              {/* Fallback box if only 1 property exists */}
              {displayProperties.length === 1 && (
                <div className="h-[250px] lg:h-full bg-white/40 backdrop-blur border border-white/60 p-8 rounded-[2rem] flex flex-col justify-center items-start text-left gap-3">
                  <TreePine className="w-8 h-8 text-primary/60" />
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    Tu terreno de ensueño
                  </h3>
                  <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                    Buscamos y filtramos las mejores opciones de tierra en zonas de crecimiento con esquemas de financiamiento a tu medida.
                  </p>
                  <Link 
                    to="/solicita-inmueble" 
                    className="inline-flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline"
                  >
                    <span>Búsqueda Inteligente</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </section>
  );
};

export default AgentFeaturedBento;
