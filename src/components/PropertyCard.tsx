import { Link } from 'react-router-dom';
import { Bed, Bath, Square, ChevronRight } from 'lucide-react';
import { CBFProperty, formatPrice } from '@/lib/cbf';

interface PropertyCardProps {
  property: CBFProperty;
  variant?: 'default' | 'compact' | 'bento';
}

const PropertyCard = ({ property, variant = 'default' }: PropertyCardProps) => {
  const image = property.imagenes_propiedades?.[0]?.image_url ?? 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop';
  
  // Custom badge resolution
  const getBadgeLabel = () => {
    switch (property.id_tipo_accion) {
      case 2: return 'Renta';
      case 4: return 'Pre-Venta';
      case 6: return 'Remate';
      default: return 'Venta';
    }
  };
  
  const badge = getBadgeLabel();
  const location = [property.colonia, property.ciudad_nombre || property.direccion].filter(Boolean).slice(0, 2).join(' • ') || 'México';

  if (variant === 'compact') {
    return (
      <Link 
        to={`/properties/${property.id}`} 
        className="group block bg-white/40 backdrop-blur border border-white/60 hover:border-primary/20 rounded-3xl overflow-hidden shadow-card hover:shadow-elegant hover:scale-[1.01] hover:-translate-y-0.5 transition-all duration-500"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl">
          <img src={image} alt={property.nombre} className="w-full h-full object-cover image-zoom" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/80 backdrop-blur-md text-primary text-[10px] uppercase tracking-widest font-sans font-semibold rounded-full shadow-sm">
              {badge}
            </span>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <span className="text-white font-serif text-lg font-semibold tracking-wide drop-shadow-sm">
              {formatPrice(property.precio)}
            </span>
          </div>
        </div>
        <div className="p-5">
          <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors mb-1 truncate leading-tight">
            {property.nombre}
          </h3>
          <p className="font-sans text-xs text-muted-foreground mb-4 truncate tracking-wide">{location}</p>
          <div className="flex justify-between items-center border-t border-primary/5 pt-3.5">
            <div className="flex gap-4 text-xs text-muted-foreground font-sans">
              {property.habitaciones != null && property.habitaciones > 0 && (
                <span className="flex items-center gap-1.5">
                  <Bed className="w-3.5 h-3.5 stroke-primary/70" />
                  <span>{property.habitaciones}</span>
                </span>
              )}
              {property.banios != null && property.banios > 0 && (
                <span className="flex items-center gap-1.5">
                  <Bath className="w-3.5 h-3.5 stroke-primary/70" />
                  <span>{property.banios}</span>
                </span>
              )}
              {property.area != null && property.area > 0 && (
                <span className="flex items-center gap-1.5">
                  <Square className="w-3.5 h-3.5 stroke-primary/70" />
                  <span>{property.area}m²</span>
                </span>
              )}
            </div>
            <span className="text-primary group-hover:translate-x-1 transition-transform duration-300">
              <ChevronRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'bento') {
    return (
      <Link 
        to={`/properties/${property.id}`} 
        className="group relative w-full h-full block rounded-3xl overflow-hidden shadow-card hover:shadow-elegant border border-white/60"
      >
        <img src={image} alt={property.nombre} className="w-full h-full object-cover image-zoom absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-black/10" />
        <div className="absolute top-6 left-6">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-primary text-[10px] uppercase tracking-widest font-sans font-semibold rounded-full">
            {badge}
          </span>
        </div>
        <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col gap-2">
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/80">{location}</span>
          <h3 className="font-serif text-2xl md:text-3xl font-semibold tracking-wide truncate group-hover:text-accent transition-colors leading-tight">
            {property.nombre}
          </h3>
          <div className="flex justify-between items-center border-t border-white/15 pt-3 mt-1">
            <span className="font-serif text-lg md:text-xl font-bold tracking-wide text-accent">
              {formatPrice(property.precio)}
            </span>
            <div className="flex gap-3 text-xs text-white/95">
              {property.habitaciones != null && <span>{property.habitaciones} Rec</span>}
              {property.banios != null && <span>{property.banios} Baños</span>}
              {property.area != null && <span>{property.area} m²</span>}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link 
      to={`/properties/${property.id}`} 
      className="min-w-[85vw] md:min-w-[40vw] group cursor-pointer snap-center block"
    >
      <div className="relative aspect-[4/3] mb-6 overflow-hidden rounded-3xl border border-primary/5 shadow-sm">
        <img src={image} alt={property.nombre} className="w-full h-full object-cover image-zoom" />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/80 backdrop-blur-md text-primary text-[10px] uppercase tracking-widest font-sans font-semibold rounded-full shadow-sm">
            {badge}
          </span>
        </div>
      </div>
      <div className="flex justify-between items-start px-2">
        <div className="max-w-[70%]">
          <h3 className="font-serif text-xl md:text-2xl text-foreground mb-1 group-hover:text-primary transition-colors truncate tracking-wide leading-snug">
            {property.nombre}
          </h3>
          <p className="font-sans text-xs text-muted-foreground tracking-wide truncate">
            {location}{property.area ? ` • ${property.area}m²` : ''}
          </p>
        </div>
        <div className="text-right">
          <span className="font-serif font-bold text-lg text-primary whitespace-nowrap">
            {formatPrice(property.precio)}
          </span>
          <span className="block text-[9px] uppercase tracking-widest text-muted-foreground mt-0.5">
            Valor de lista
          </span>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
