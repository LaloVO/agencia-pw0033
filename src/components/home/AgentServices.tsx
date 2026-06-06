import { useEffect, useRef, useState } from 'react';
import { Sparkles, Map, Landmark } from 'lucide-react';

const AgentServices = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      title: "Inversión en Tierra",
      icon: <Map className="w-5 h-5 text-primary" />,
      desc: "Localizamos y comercializamos terrenos campestres, ecológicos y residenciales con alta proyección de desarrollo. Perfectos para consolidar proyectos a mediano plazo o casas de campo."
    },
    {
      title: "Comercialización Selecta",
      icon: <Sparkles className="w-5 h-5 text-primary" />,
      desc: "Promocionamos tu propiedad con un enfoque artístico e inteligente. Diseñamos planes de marketing digital personalizados para llegar al perfil de comprador ideal en el menor tiempo."
    },
    {
      title: "Asesoría Legal Patrimonial",
      icon: <Landmark className="w-5 h-5 text-primary" />,
      desc: "Garantizamos certeza jurídica absoluta en cada firma. Brindamos acompañamiento en escrituración, revisión catastral y análisis ejidal/privado para proteger al 100% tu inversión."
    }
  ];

  return (
    <section 
      ref={sectionRef} 
      className="py-24 px-6 md:px-12 lg:px-20 bg-transparent border-t border-primary/10 relative z-10"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header (No decorative marketing tags, just clean layout) */}
        <div className="mb-16 max-w-xl text-left">
          <h2 className={`font-serif text-3xl md:text-4xl text-foreground font-semibold leading-tight transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}>
            Servicios inmobiliarios de <span className="italic font-light text-primary/80">alta costura.</span>
          </h2>
          <p className={`font-sans text-sm text-muted-foreground mt-4 leading-relaxed transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}>
            Un portafolio de soluciones diseñado para el inversor formal. Nos encargamos de todo el proceso con discreción y máxima efectividad jurídica.
          </p>
        </div>

        {/* 3-Column Layout with Thin Dividers */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-0 border border-primary/10 rounded-[2rem] bg-white/35 backdrop-blur overflow-hidden transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`p-8 lg:p-10 flex flex-col items-start text-left group hover:bg-white/40 transition-colors duration-300 ${
                index < 2 ? 'border-b md:border-b-0 md:border-r border-primary/10' : ''
              }`}
            >
              {/* Giant Serif Number */}
              <span className="text-5xl font-serif font-light text-primary/20 leading-none mb-6 block group-hover:text-primary/45 transition-colors">
                0{index + 1}
              </span>
              
              {/* Service Icon inside a glass badge */}
              <div className="w-9 h-9 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center mb-4">
                {service.icon}
              </div>
              
              {/* Service Title */}
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3 tracking-wide">
                {service.title}
              </h3>
              
              {/* Service Description */}
              <p className="font-sans text-xs lg:text-sm text-muted-foreground leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AgentServices;
