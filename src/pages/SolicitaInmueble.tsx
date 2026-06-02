import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FormularioMultiStep from "@/components/home/FormularioMultiStep";
import { useSiteUser } from "@/hooks/useSiteUser";
import { TreePine } from "lucide-react";

export default function SolicitaInmueble() {
  const { site, user } = useSiteUser();

  const brandName = site?.site_name || "ROOT Inmobiliaria";
  const agentName = user?.nombre_usuario || "nuestro equipo";

  return (
    <>
      <Helmet>
        <title>Búsqueda Inteligente | {brandName}</title>
        <meta
          name="description"
          content={`En ${brandName} te ayudamos a perfilar tu hogar o terreno ideal. Completa nuestro cuestionario en 6 pasos y recibe asesoría legal y de inversión por ${agentName}.`}
        />
      </Helmet>

      <div className="bg-surface text-foreground min-h-screen relative overflow-hidden font-sans bg-texture bg-noise selection:bg-primary/20 selection:text-primary">
        <Navbar />

        <main className="min-h-screen relative z-10 pt-28 pb-20">
          <div className="max-w-4xl mx-auto px-6">
            
            {/* Header de la Sección */}
            <div className="text-center mb-12 flex flex-col items-center gap-3">
              <div className="flex items-center gap-2">
                <TreePine className="w-4 h-4 text-primary" />
                <span className="text-[10px] tracking-[0.25em] font-sans font-semibold uppercase text-muted-foreground">
                  Perfilamiento Patrimonial
                </span>
              </div>
              
              <h1 className="font-serif text-3xl md:text-5xl text-foreground font-semibold leading-tight tracking-wide">
                Búsqueda Inteligente Inmobiliaria
              </h1>
              
              <p className="font-sans text-xs md:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed mt-1">
                Define tu presupuesto, expediente y cuéntanos sobre tu rutina diaria y planes. Nuestro motor buscará y filtrará las mejores residencias y terrenos campestres para ti.
              </p>
            </div>

            {/* Glass Box Wrapper for FormularioMultiStep */}
            <div className="bg-white/40 backdrop-blur border border-white/60 rounded-[2.5rem] p-6 md:p-10 shadow-card hover:shadow-elegant transition-all duration-500">
              <FormularioMultiStep />
            </div>
            
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
