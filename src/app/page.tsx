import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TickerBanner from '@/components/TickerBanner';
import StatsSection from '@/components/StatsSection';
import TrustedBy from '@/components/TrustedBy';
import FeatureSection from '@/components/FeatureSection';
import HowItWorks from '@/components/HowItWorks';
import Problem from '@/components/Problem';
import SocialProof from '@/components/SocialProof';
import BlueBanner from '@/components/BlueBanner';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import StickyFeatureWrapper from '@/components/StickyFeatureWrapper';
import BuyerIllustration from '@/components/illustrations/BuyerIllustration';
import SellerIllustration from '@/components/illustrations/SellerIllustration';
import HowWorksIllustration from '@/components/illustrations/HowWorksIllustration';
import SecurityIllustration from '@/components/illustrations/SecurityIllustration';

export default function Home() {
  return (
    <>
      <RevealObserver />
      <Navbar />
      <main>
        {/* Hero — above the fold, sem AnimateOnScroll */}
        <Hero />

        {/* Ticker banner */}
       

        <AnimateOnScroll delay={0.1}>
          <StatsSection />
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.1}>
          <Problem />
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.1}>
          <TrustedBy />
        </AnimateOnScroll>

        <StickyFeatureWrapper index={0}>
          <FeatureSection
            label="Para compradores"
            title="Compre com total segurança"
            description="Pague via Pix e seu dinheiro fica protegido na Segura Pay. Só libere o pagamento depois de receber e inspecionar o produto. Zero risco de golpe."
            ctaText="Comprar com segurança"
            illustration={<BuyerIllustration />}
            bg="#ffffff"
          />
        </StickyFeatureWrapper>

        <StickyFeatureWrapper index={1}>
          <FeatureSection
            label="Para vendedores"
            title="Venda sem medo de chargeback"
            description="Gere um link em segundos pelo WhatsApp. O comprador paga e você só envia quando o dinheiro já estiver retido. Receba na hora que ele confirmar."
            ctaText="Começar a vender"
            illustration={<SellerIllustration />}
            reversed
            bg="#F2F4F7"
          />
        </StickyFeatureWrapper>

        <StickyFeatureWrapper index={2}>
          <FeatureSection
            label="Como funciona"
            title="Simples como mandar uma mensagem"
            description="4 passos via WhatsApp. Sem app novo, sem cadastro complicado. Vendedor gera o link, comprador paga, produto é enviado e o Pix é liberado."
            ctaText="Ver na prática"
            illustration={<HowWorksIllustration />}
            bg="#ffffff"
          />
        </StickyFeatureWrapper>

        <StickyFeatureWrapper index={3}>
          <FeatureSection
            label="Segurança"
            title="Proteção total para as duas partes"
            description="Autenticação de identidade, contrato digital automático e custódia regulada pelo Banco Central. Se algo der errado, a Segura Pay cobre 100%."
            ctaText="Saiba mais sobre segurança"
            illustration={<SecurityIllustration />}
            reversed
            bg="#F2F4F7"
          />
        </StickyFeatureWrapper>

        <AnimateOnScroll delay={0.1}>
          <HowItWorks />
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.1}>
          <SocialProof />
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.1}>
          <BlueBanner />
        </AnimateOnScroll>
      </main>
      <Footer />
    </>
  );
}
