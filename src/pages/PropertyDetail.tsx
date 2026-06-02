import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Bed, Bath, Square, Car, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { fetchProperty, formatPrice } from '@/lib/cbf';
import { useSiteUser } from '@/hooks/useSiteUser';

const PropertyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user, site } = useSiteUser();

  const { data: property, isLoading, error } = useQuery({
    queryKey: ['property', id],
    queryFn: () => fetchProperty(id!),
    enabled: !!id,
  });

  const whatsappNumber = user?.telefono_usuario?.replace(/\D/g, '') ?? '';
  const whatsappMsg = property
    ? encodeURIComponent(`Hola ${user?.nombre_usuario || ''}, me interesa recibir más información sobre la propiedad: ${property.nombre}`)
    : '';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

  if (isLoading) {
    return (
      <>
        <Navbar />
        <main className="pt-28 min-h-screen bg-surface px-6 md:px-12 animate-pulse bg-texture bg-noise">
          <div className="max-w-7xl mx-auto">
            <div className="h-8 bg-primary/5 rounded-full w-1/3 mb-8" />
            <div className="aspect-[21/9] bg-primary/5 rounded-[2rem] mb-8" />
            <div className="h-10 bg-primary/5 rounded-full w-1/2 mb-4" />
            <div className="h-4 bg-primary/5 rounded-full w-1/3" />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !property) {
    return (
      <>
        <Navbar />
        <main className="pt-28 min-h-screen bg-surface bg-texture bg-noise flex items-center justify-center">
          <div className="text-center p-8 bg-white/40 backdrop-blur border border-white/60 rounded-[2rem] max-w-md shadow-card">
            <p className="font-serif text-2xl text-foreground font-semibold mb-4">Propiedad no encontrada</p>
            <p className="font-sans text-xs text-muted-foreground mb-6">
              El inmueble que buscas no está disponible o la ruta es incorrecta.
            </p>
            <Link 
              to="/propiedades" 
              className="inline-flex bg-primary text-white text-xs uppercase tracking-widest font-semibold px-6 py-3 rounded-full hover:bg-primary/95 transition-all shadow-sm"
            >
              Ver todas las propiedades
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const images = property.imagenes_propiedades ?? [];
  const mainImage = images[0]?.image_url ?? 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop';
  
  const getBadgeLabel = () => {
    switch (property.id_tipo_accion) {
      case 2: return 'Renta';
      case 4: return 'Pre-Venta';
      case 6: return 'Remate';
      default: return 'Venta';
    }
  };
  const badge = getBadgeLabel();
  const location = [property.colonia, property.ciudad_nombre || property.direccion].filter(Boolean).join(', ') || 'México';

  return (
    <>
      <Helmet>
        <title>{property.nombre} | {site?.site_name || 'ROOT Inmobiliaria'}</title>
        <meta name="description" content={property.descripcion ?? property.nombre} />
      </Helmet>

      <Navbar />

      <div className="bg-surface text-foreground min-h-screen relative overflow-hidden font-sans bg-texture bg-noise selection:bg-primary/20 selection:text-primary">
        <main className="pt-28 min-h-screen relative z-10">
          
          {/* Navigation Back button */}
          <div className="px-6 md:px-12 py-6 max-w-7xl mx-auto">
            <Link
              to="/propiedades"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-primary" />
              <span>Volver a Propiedades</span>
            </Link>
          </div>

          {/* Luxury image grid */}
          <div className="px-6 md:px-12 max-w-7xl mx-auto mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 rounded-[2rem] overflow-hidden border border-primary/10 bg-white/40 p-3 shadow-card">
              <div className="aspect-[4/3] md:aspect-auto md:col-span-2 md:h-[450px] rounded-2xl overflow-hidden">
                <img src={mainImage} alt={property.nombre} className="w-full h-full object-cover" />
              </div>
              
              <div className="hidden md:flex flex-col gap-3 h-[450px]">
                {images.slice(1, 3).map((img, i) => (
                  <div key={i} className="flex-1 rounded-2xl overflow-hidden">
                    <img src={img.image_url} alt={`${property.nombre} ${i + 2}`} className="w-full h-full object-cover" />
                  </div>
                ))}
                
                {/* Fallback image slots if not enough images */}
                {images.length < 2 && (
                  <div className="flex-1 bg-primary/5 rounded-2xl flex items-center justify-center font-serif text-primary/30 text-xs italic">
                    Roots Inmobiliaria
                  </div>
                )}
                {images.length < 3 && (
                  <div className="flex-1 bg-primary/5 rounded-2xl flex items-center justify-center font-serif text-primary/30 text-xs italic">
                    Amo mis raíces
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Details & Contact Grid */}
          <div className="px-6 md:px-12 max-w-7xl mx-auto pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              
              {/* Details Column */}
              <div className="lg:col-span-2 flex flex-col items-start text-left">
                
                {/* Badges */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3.5 py-1 bg-primary text-white text-[10px] uppercase tracking-widest font-semibold rounded-full shadow-sm">
                    {badge}
                  </span>
                  {property.tipo && (
                    <span className="px-3.5 py-1 bg-white/70 backdrop-blur border border-primary/10 text-primary text-[10px] uppercase tracking-widest font-semibold rounded-full capitalize">
                      {property.tipo}
                    </span>
                  )}
                </div>

                <h1 className="font-serif text-3xl md:text-4xl text-foreground font-semibold leading-tight mb-4">
                  {property.nombre}
                </h1>

                {location && (
                  <p className="flex items-center gap-1.5 text-muted-foreground font-sans text-sm mb-8">
                    <MapPin className="w-4 h-4 text-primary" />
                    {location}
                  </p>
                )}

                {/* Property specs stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full mb-10">
                  {property.habitaciones != null && property.habitaciones > 0 && (
                    <div className="bg-white/40 backdrop-blur border border-white/60 rounded-3xl p-5 text-center shadow-card">
                      <Bed className="w-5 h-5 mx-auto mb-2 text-primary" />
                      <p className="font-serif text-xl font-semibold text-foreground">{property.habitaciones}</p>
                      <p className="text-[10px] text-muted-foreground font-sans uppercase tracking-wider">Recámaras</p>
                    </div>
                  )}
                  {property.banios != null && property.banios > 0 && (
                    <div className="bg-white/40 backdrop-blur border border-white/60 rounded-3xl p-5 text-center shadow-card">
                      <Bath className="w-5 h-5 mx-auto mb-2 text-primary" />
                      <p className="font-serif text-xl font-semibold text-foreground">{property.banios}</p>
                      <p className="text-[10px] text-muted-foreground font-sans uppercase tracking-wider">Baños</p>
                    </div>
                  )}
                  {property.area != null && property.area > 0 && (
                    <div className="bg-white/40 backdrop-blur border border-white/60 rounded-3xl p-5 text-center shadow-card">
                      <Square className="w-5 h-5 mx-auto mb-2 text-primary" />
                      <p className="font-serif text-xl font-semibold text-foreground">{property.area}</p>
                      <p className="text-[10px] text-muted-foreground font-sans uppercase tracking-wider">m² Lote</p>
                    </div>
                  )}
                  {property.estacionamientos != null && property.estacionamientos > 0 && (
                    <div className="bg-white/40 backdrop-blur border border-white/60 rounded-3xl p-5 text-center shadow-card">
                      <Car className="w-5 h-5 mx-auto mb-2 text-primary" />
                      <p className="font-serif text-xl font-semibold text-foreground">{property.estacionamientos}</p>
                      <p className="text-[10px] text-muted-foreground font-sans uppercase tracking-wider">Cajones</p>
                    </div>
                  )}
                </div>

                {/* Description */}
                {property.descripcion && (
                  <div className="border-t border-primary/10 pt-8 w-full">
                    <h2 className="font-serif text-2xl text-foreground font-semibold mb-4">Descripción</h2>
                    <p className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                      {property.descripcion}
                    </p>
                  </div>
                )}
                
              </div>

              {/* Contact Sidebar Card */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-white/40 backdrop-blur border border-white/60 rounded-[2rem] p-8 shadow-card flex flex-col">
                  
                  {/* Price */}
                  <p className="font-serif text-3xl font-bold text-primary mb-1">{formatPrice(property.precio)}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-sans mb-8">
                    {badge === 'Renta' ? 'arrendamiento mensual' : 'valor de venta'}
                  </p>

                  {/* Dynamic Agent profile */}
                  {user && (
                    <div className="flex items-center gap-3.5 mb-8 pb-8 border-b border-primary/10">
                      {user.imagen_perfil_usuario ? (
                        <img
                          src={user.imagen_perfil_usuario}
                          alt={user.nombre_usuario}
                          className="w-12 h-12 rounded-full object-cover border border-primary/10"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center font-serif text-xl text-primary font-bold border border-primary/10">
                          {user.nombre_usuario[0]}
                        </div>
                      )}
                      <div className="text-left">
                        <p className="font-serif font-semibold text-foreground leading-snug">{user.nombre_usuario}</p>
                        <p className="font-sans text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">Asesor Inmobiliario</p>
                      </div>
                    </div>
                  )}

                  {/* Call WhatsApp CTA */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3.5 bg-primary hover:bg-primary/95 text-white rounded-full font-sans font-semibold text-xs uppercase tracking-widest shadow-sm hover:scale-[1.01] transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Contactar por WhatsApp</span>
                  </a>

                  <div className="my-6 border-t border-primary/10" />

                  {/* Smart Search cross-sell */}
                  <div className="space-y-4 text-left">
                    <h4 className="font-serif text-lg text-primary font-semibold">¿Buscas otro escenario?</h4>
                    <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                      Si este inmueble no se adapta por completo a tu estilo de vida, completa nuestro cuestionario inteligente. Diseñamos expedientes y localizamos terrenos a tu medida.
                    </p>
                    <Link
                      to="/solicita-inmueble"
                      className="flex items-center justify-center gap-2 w-full py-3 border border-accent text-accent hover:bg-accent hover:text-white rounded-full font-sans font-semibold text-[10px] uppercase tracking-widest transition-all duration-300"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Búsqueda Inteligente</span>
                    </Link>
                  </div>
                  
                </div>
              </div>

            </div>
          </div>

        </main>
        <Footer />
      </div>
    </>
  );
};

export default PropertyDetail;
