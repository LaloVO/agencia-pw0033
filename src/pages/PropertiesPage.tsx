import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import { useProperties } from '@/hooks/useProperties';
import { useSiteUser } from '@/hooks/useSiteUser';
import { TreePine, LayoutGrid, Loader2 } from 'lucide-react';

export default function PropertiesPage() {
  const { properties, isLoading } = useProperties({ limit: 100 });
  const { site } = useSiteUser();

  const brandName = site?.site_name || 'ROOT Inmobiliaria';

  return (
    <>
      <Helmet>
        <title>Portafolio Exclusivo | {brandName}</title>
        <meta
          name="description"
          content={`Explora nuestra cuidada colección de terrenos campestres, casas y lotes residenciales de alta gama en México con ${brandName}.`}
        />
      </Helmet>

      <Navbar />

      <div className="bg-surface text-foreground min-h-screen relative overflow-hidden font-sans bg-texture bg-noise selection:bg-primary/20 selection:text-primary">
        <main className="min-h-screen relative z-10 pt-28 pb-20">
          
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            
            {/* Header */}
            <div className="mb-16 border-b border-primary/10 pb-10 flex flex-col items-start gap-3">
              <div className="flex items-center gap-2">
                <TreePine className="w-4 h-4 text-primary" />
                <span className="text-[10px] tracking-[0.25em] font-sans font-semibold uppercase text-muted-foreground">
                  Catálogo Activo
                </span>
              </div>
              <h1 className="font-serif text-3xl md:text-5xl text-foreground font-semibold leading-tight tracking-wide">
                Propiedades Selectas
              </h1>
              <p className="font-sans text-xs sm:text-sm text-muted-foreground max-w-xl leading-relaxed mt-1">
                Una curaduría exclusiva de terrenos campestres, lotes y proyectos residenciales con seguridad jurídica garantizada y viabilidad ecológica.
              </p>
            </div>

            {/* Catalog Content */}
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-32 gap-3 text-muted-foreground">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                <span className="text-[10px] uppercase tracking-widest font-semibold font-sans">Cargando portafolio...</span>
              </div>
            ) : properties.length === 0 ? (
              <div className="bg-white/40 backdrop-blur border border-white/60 p-12 rounded-[2rem] text-center flex flex-col items-center justify-center gap-4 max-w-xl mx-auto min-h-[300px] shadow-card">
                <LayoutGrid className="w-10 h-10 text-primary/40" />
                <h3 className="font-serif text-xl text-foreground font-semibold">Catálogo en actualización</h3>
                <p className="font-sans text-xs md:text-sm text-muted-foreground leading-relaxed">
                  Estamos integrando nuevas oportunidades campestres con facilidades de pago. Por favor contacta a nuestro asesor para detalles directos.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {properties.map((property) => (
                  <div key={property.id} className="w-full">
                    <PropertyCard property={property} variant="compact" />
                  </div>
                ))}
              </div>
            )}

          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
