import { useEffect, useRef, useState } from 'react';
import { useSiteUser } from '@/hooks/useSiteUser';
import { MessageSquare, Mail, Phone, Send, TreePine } from 'lucide-react';

const BioAgent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { user } = useSiteUser();
  
  // Contact form state
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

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

  const agentName = user?.nombre_usuario || 'Asesor Demo';
  const agentPhone = user?.telefono_usuario || '';
  const agentEmail = user?.email_usuario || '';
  const agentImg = user?.imagen_perfil_usuario || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop'; // Elegant business profile placeholder

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const text = `Hola ${agentName}, mi nombre es ${name}. ${message ? message : 'Me interesa recibir asesoría sobre sus terrenos campestres o propiedades.'}`;
    const cleanPhone = agentPhone.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
    
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section 
      ref={sectionRef}
      className="py-24 px-6 md:px-12 lg:px-20 bg-transparent border-t border-primary/10 relative z-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Profile Picture Frame */}
          <div className={`lg:col-span-5 flex justify-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="relative w-full max-w-[320px] aspect-[4/5] rounded-[2rem] p-3 bg-white border border-primary/15 shadow-[0_12px_40px_rgba(63,77,43,0.05)]">
              <div className="w-full h-full rounded-2xl overflow-hidden relative">
                <img 
                  src={agentImg} 
                  alt={agentName} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent pointer-events-none" />
              </div>
              
              {/* Organic branch offset accent */}
              <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center shadow-sm">
                <TreePine className="w-5 h-5 text-primary" />
              </div>
            </div>
          </div>

          {/* Right Column: Bio Letter & Quick Contact Form */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Bio Title */}
            <span className={`font-script text-3xl text-primary mt-1 -rotate-[1deg] origin-left transition-all duration-1000 delay-100 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}>
              Echando raíces contigo
            </span>
            
            <h2 className={`font-serif text-3xl md:text-4xl text-foreground font-semibold leading-tight mt-2 mb-6 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              Asesoría de raíz con <span className="italic font-light text-primary/80">{agentName}.</span>
            </h2>

            {/* Letter Body */}
            <div className={`font-sans text-sm md:text-base text-muted-foreground leading-relaxed flex flex-col gap-4 mb-8 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              <p>
                Hola, es un placer saludarte. Creo firmemente que adquirir una propiedad es mucho más que firmar un contrato: es sembrar la semilla de tu historia familiar o consolidar un patrimonio que perdurará por generaciones.
              </p>
              <p>
                Por ello, en Agencia nos especializamos en ofrecer lotes campestres, terrenos y desarrollos con **certeza jurídica absoluta** y en entornos de gran valor ecológico y alta plusvalía. Mi compromiso es guiarte con transparencia, honestidad y soluciones de pago a tu medida.
              </p>
            </div>

            {/* Quick WhatsApp Lead Capture Form */}
            <div className={`w-full max-w-lg bg-white/40 backdrop-blur border border-white/60 p-6 rounded-[2rem] shadow-card hover:shadow-elegant transition-all duration-300 transition-all duration-1000 delay-450 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <MessageSquare className="w-4.5 h-4.5 text-primary" />
                <span>¿Tienes dudas? Consulta directa por WhatsApp</span>
              </h3>
              
              <form onSubmit={handleSendMessage} className="flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input 
                    type="text" 
                    required
                    placeholder="Tu nombre completo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/50 border border-primary/10 rounded-full px-4 py-2.5 text-xs font-sans text-foreground placeholder:text-muted-foreground/75 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                  />
                  <div className="flex items-center text-xs font-sans text-muted-foreground bg-primary/5 rounded-full px-4 py-2.5 border border-primary/5">
                    <Phone className="w-3.5 h-3.5 text-primary mr-2" />
                    <span>{agentPhone || 'WhatsApp Asesor'}</span>
                  </div>
                </div>
                
                <input 
                  type="text" 
                  placeholder="¿En qué zona o propiedad estás interesado? (Opcional)"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white/50 border border-primary/10 rounded-full px-4 py-2.5 text-xs font-sans text-foreground placeholder:text-muted-foreground/75 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                />

                <button 
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/95 text-white text-[10px] uppercase tracking-widest font-semibold py-3 px-6 rounded-full transition-all flex items-center justify-center gap-2 shadow-sm hover:scale-[1.01]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Iniciar Chat en WhatsApp</span>
                </button>
              </form>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default BioAgent;
