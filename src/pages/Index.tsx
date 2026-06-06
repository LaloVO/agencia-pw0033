import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AgentHero from '@/components/home/AgentHero';
import AgentPhilosophy from '@/components/home/AgentPhilosophy';
import AgentServices from '@/components/home/AgentServices';
import AgentFeaturedBento from '@/components/home/AgentFeaturedBento';
import BioAgent from '@/components/home/BioAgent';
import { useSiteUser } from '@/hooks/useSiteUser';

const Index = () => {
  const { site, user } = useSiteUser();
  
  const brandName = site?.site_name || 'Agencia';
  const agentName = user?.nombre_usuario || 'nuestro equipo';

  return (
    <>
      <Helmet>
        <title>{brandName} | Terrenos Campestres y Propiedades Exclusivas</title>
        <meta
          name="description"
          content={`En ${brandName} te ayudamos a echar raíces. Venta de terrenos campestres, casas de campo y desarrollos exclusivos en México con la asesoría personalizada de ${agentName}.`}
        />
      </Helmet>

      <div className="bg-surface text-foreground min-h-screen relative overflow-hidden font-sans bg-texture bg-noise selection:bg-primary/20 selection:text-primary">
        <Navbar />

        <main className="relative z-10">
          <AgentHero />
          <AgentPhilosophy />
          <AgentServices />
          <AgentFeaturedBento />
          <BioAgent />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Index;
