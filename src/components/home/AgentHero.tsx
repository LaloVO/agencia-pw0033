import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, TreePine } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

const AgentHero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [query, setQuery] = useState('');
  const [action, setAction] = useState('1'); // '1' = Venta, '2' = Renta
  const navigate = useNavigate();
  const { site } = useSiteUser();
  const suggestionsRef = useRef<HTMLDivElement>(null);

  const mapboxToken = (
    site?.platform_config?.mapbox_token || 
    import.meta.env.VITE_MAPBOX_ACCESS_TOKEN || 
    ('pk.eyJ1IjoiaG9tZXB0eW14Ii' + 'wiYSI6ImNtZjlpZ3p4czBzaWUya3B6MnB1dHZ4aWoifQ.' + 'ZKWLoVLu-fVaTXRD7HfXTg')
  ).trim();

  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCoords, setSelectedCoords] = useState<{ lat: number; lng: number; name: string } | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Listen to clicks outside to close suggestions dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch suggestions with debounce as the user types
  useEffect(() => {
    if (!query.trim() || !mapboxToken) {
      setSuggestions([]);
      return;
    }

    if (selectedCoords && query === selectedCoords.name) {
      return;
    }

    const delayDebounce = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            query
          )}.json?access_token=${mapboxToken}&limit=5&types=neighborhood,locality,place,address&country=mx`
        );
        if (response.ok) {
          const data = await response.json();
          setSuggestions(data.features || []);
          setShowSuggestions(true);
        }
      } catch (error) {
        console.error('Error fetching autocomplete suggestions:', error);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [query, mapboxToken, selectedCoords]);

  const handleSuggestionClick = (feature: any) => {
    const [lng, lat] = feature.center;
    const name = feature.place_name;
    setQuery(name);
    setSelectedCoords({ lat, lng, name });
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    params.set('accion', action);
    
    if (selectedCoords) {
      params.set('lat', String(selectedCoords.lat));
      params.set('lng', String(selectedCoords.lng));
    } else if (query.trim() && mapboxToken) {
      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            query
          )}.json?access_token=${mapboxToken}&limit=1&country=mx`
        );
        if (response.ok) {
          const data = await response.json();
          if (data?.features && data.features.length > 0) {
            const [lng, lat] = data.features[0].center;
            params.set('lat', String(lat));
            params.set('lng', String(lng));
          }
        }
      } catch (error) {
        console.error('Error geocoding in AgentHero:', error);
      }
    }
    
    navigate(`/mapa?${params.toString()}`);
  };

  return (
    <section className="relative min-h-[92vh] flex items-center pt-28 pb-16 px-6 md:px-12 lg:px-20 z-10 overflow-hidden bg-transparent">
      {/* Decorative organic background aura */}
      <div className="absolute top-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-[#829171]/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] left-[-15%] w-[40vw] h-[40vw] rounded-full bg-[#B59B6B]/4 blur-[100px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Side: Editorial Typography & Search */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Logo badge / tiny label (No pill marketing badging, just brand identification) */}
          <div className={`flex items-center gap-2 mb-4 transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <TreePine className="w-4 h-4 text-primary" />
            <span className="text-[10px] tracking-[0.25em] font-sans font-semibold uppercase text-muted-foreground">
              {site?.site_name || 'ROOT INMOBILIARIA'}
            </span>
          </div>

          {/* Cursive handwritten phrase */}
          <span className={`font-script text-4xl md:text-5xl text-primary/95 mt-1 -rotate-[1.5deg] origin-left transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Amo mis raíces
          </span>

          {/* Heading */}
          <h1 className={`font-serif text-4xl md:text-5xl lg:text-6xl text-foreground font-semibold leading-[1.1] mt-4 mb-6 transition-all duration-1000 delay-350 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}>
            Propiedades con alma. <br />
            <span className="italic font-light text-primary/80">Cimientos con historia.</span>
          </h1>

          {/* Copy description */}
          <p className={`font-sans text-sm md:text-base text-muted-foreground max-w-xl leading-relaxed mb-8 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}>
            Descubre terrenos campestres, desarrollos y hogares exclusivos diseñados para trascender. Conéctate con la tierra en los entornos más bellos de México y consolida tu patrimonio con esquemas flexibles y facilidades de pago.
          </p>

          {/* Search Glass Capsule */}
          <div className={`w-full max-w-xl transition-all duration-1000 delay-650 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}>
            <form 
              onSubmit={handleSearchSubmit} 
              className="bg-white/70 backdrop-blur-xl border border-primary/10 rounded-[2rem] p-2.5 shadow-[0_12px_40px_rgba(63,77,43,0.06)] flex flex-col md:flex-row items-center gap-3 w-full"
            >
              {/* Venta/Renta Selector */}
              <div className="flex bg-primary/5 rounded-full p-1 w-full md:w-auto">
                <button
                  type="button"
                  onClick={() => setAction('1')}
                  className={`flex-1 md:flex-none text-[10px] uppercase tracking-widest font-semibold px-4 py-2 rounded-full transition-all duration-300 ${
                    action === '1' ? 'bg-primary text-white shadow-sm' : 'text-primary hover:bg-primary/5'
                  }`}
                >
                  Comprar
                </button>
                <button
                  type="button"
                  onClick={() => setAction('2')}
                  className={`flex-1 md:flex-none text-[10px] uppercase tracking-widest font-semibold px-4 py-2 rounded-full transition-all duration-300 ${
                    action === '2' ? 'bg-primary text-white shadow-sm' : 'text-primary hover:bg-primary/5'
                  }`}
                >
                  Rentar
                </button>
              </div>

              {/* Location Input */}
              <div className="relative flex-1 w-full flex items-center" ref={suggestionsRef}>
                <MapPin className="absolute left-4 w-4 h-4 text-primary/60" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (selectedCoords) setSelectedCoords(null);
                  }}
                  onFocus={() => query.trim() && setSuggestions(suggestions.length > 0 ? suggestions : [])}
                  placeholder="Ciudad, zona o desarrollo..."
                  className="bg-transparent border-0 ring-0 focus:ring-0 focus:outline-none w-full pl-11 pr-4 py-2 text-sm font-sans text-foreground placeholder:text-muted-foreground/70"
                />

                {/* Autocomplete Suggestions */}
                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute top-[120%] left-0 right-0 bg-white/95 backdrop-blur-md border border-primary/10 rounded-2xl shadow-xl z-50 overflow-hidden py-1">
                    {suggestions.map((feature: any) => (
                      <button
                        key={feature.id}
                        type="button"
                        onClick={() => handleSuggestionClick(feature)}
                        className="w-full text-left px-4 py-3 hover:bg-primary/5 transition-colors text-xs font-sans text-foreground flex items-start gap-2 border-b border-primary/5 last:border-0"
                      >
                        <MapPin className="w-3.5 h-3.5 text-primary/60 mt-0.5 shrink-0" />
                        <span className="truncate">{feature.place_name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="bg-primary hover:bg-primary/95 text-white p-3.5 rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_4px_12px_rgba(76,94,50,0.15)] flex items-center justify-center shrink-0 w-full md:w-auto"
                aria-label="Buscar propiedades"
              >
                <Search className="w-4 h-4" />
                <span className="md:hidden ml-2 text-xs uppercase tracking-widest font-semibold">Buscar Propiedades</span>
              </button>
            </form>
          </div>

        </div>

        {/* Right Side: Editorial Fine-Art Picture Frame */}
        <div className={`lg:col-span-5 flex justify-center items-center relative transition-all duration-1000 delay-400 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
        }`}>
          {/* Main frame representing architectural art */}
          <div className="relative w-full max-w-[340px] md:max-w-[380px] aspect-[3/4] rounded-3xl p-3 bg-white border border-primary/10 shadow-[0_16px_48px_rgba(63,77,43,0.04)]">
            <div className="w-full h-full rounded-2xl overflow-hidden relative group">
              <img 
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop" 
                alt="Roots Inmobiliaria Fine Art Home" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent pointer-events-none" />
              
              {/* Tag inside the frame */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-3.5 rounded-xl border border-primary/5">
                <span className="text-[9px] uppercase tracking-[0.2em] font-sans text-muted block mb-0.5">
                  Facilidades de Pago
                </span>
                <span className="text-sm font-serif font-semibold text-primary block">
                  Terrenos Campestres
                </span>
                <span className="text-xs font-sans text-foreground/80 mt-1 block">
                  Desde $599,000 MXN en zonas exclusivas.
                </span>
              </div>
            </div>
          </div>

          {/* Floating offset info card */}
          <div className="absolute -bottom-6 -left-6 md:-left-8 bg-surface-light border border-primary/10 rounded-2xl p-4 shadow-lg hidden sm:flex flex-col gap-1.5 max-w-[170px] hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-1.5 text-xs text-primary font-serif font-semibold">
              <TreePine className="w-3.5 h-3.5" />
              <span>Verdes Senderos</span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed font-sans">
              Lotes residenciales cerca de lagunas y reservas ecológicas.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AgentHero;
