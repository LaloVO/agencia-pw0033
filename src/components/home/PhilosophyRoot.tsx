import { useEffect, useRef, useState } from 'react';
import { Compass, ShieldCheck, Landmark, Leaf } from 'lucide-react';

const PhilosophyRoot = () => {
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

  const values = [
    {
      icon: <Leaf className="w-5 h-5 text-primary" />,
      title: "Arraigo",
      desc: "Creemos en la conexión profunda con la tierra. Ayudamos a encontrar espacios que representen pertenencia y paz para ti y tu familia."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-primary" />,
      title: "Honestidad de Raíz",
      desc: "Nuestros tratos son transparentes y claros desde el primer día. Ofrecemos asesoría legal y comercial impecable para tu tranquilidad."
    },
    {
      icon: <Landmark className="w-5 h-5 text-primary" />,
      title: "Trascendencia",
      desc: "Tu patrimonio es la base del futuro. Promovemos desarrollos y lotes con excelente proyección de plusvalía y certeza jurídica."
    }
  ];

  return (
    <section 
      ref={sectionRef} 
      className="py-24 px-6 md:px-12 lg:px-20 bg-transparent relative z-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Big Philosophy Message */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <h2 className={`font-serif text-3xl md:text-4xl lg:text-5xl text-foreground font-semibold leading-tight mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              Crear raíces en la tierra correcta es el principio del <span className="italic font-light text-primary/80">legado.</span>
            </h2>
            
            <p className={`font-sans text-sm md:text-base text-muted-foreground leading-relaxed mb-8 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              En ROOT Inmobiliaria, nos alejamos del corretaje tradicional para enfocarnos en la esencia del patrimonio: la tierra y su historia. Cada terreno campestre y residencia seleccionada en nuestro portafolio cumple con un riguroso estándar de belleza natural, viabilidad y seguridad jurídica.
            </p>
            
            <p className={`font-sans text-xs md:text-sm text-primary/95 italic font-medium leading-relaxed transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              \"No vendemos simples lotes de tierra; conectamos familias con espacios donde sembrar sueños y ver crecer su futuro.\"
            </p>
          </div>

          {/* Right Column: Values Bento Board */}
          <div className={`lg:col-span-7 flex flex-col gap-6 w-full transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Highlight card (Arraigo) */}
              <div className="md:col-span-2 bg-white/40 backdrop-blur border border-white/60 p-8 rounded-3xl shadow-card hover:shadow-elegant transition-all duration-300 flex flex-col gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center">
                  {values[0].icon}
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    {values[0].title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {values[0].desc}
                  </p>
                </div>
              </div>

              {/* Honestidad Card */}
              <div className="bg-white/40 backdrop-blur border border-white/60 p-6 md:p-8 rounded-3xl shadow-card hover:shadow-elegant transition-all duration-300 flex flex-col gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center">
                  {values[1].icon}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    {values[1].title}
                  </h3>
                  <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                    {values[1].desc}
                  </p>
                </div>
              </div>

              {/* Trascendencia Card */}
              <div className="bg-white/40 backdrop-blur border border-white/60 p-6 md:p-8 rounded-3xl shadow-card hover:shadow-elegant transition-all duration-300 flex flex-col gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center">
                  {values[2].icon}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    {values[2].title}
                  </h3>
                  <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                    {values[2].desc}
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PhilosophyRoot;
