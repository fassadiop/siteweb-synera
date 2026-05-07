import MainLayout from "../layouts/MainLayout";
import HeroSection from "../sections/HeroSection";
import ProductsSection from "../sections/ProductsSection";
import ExpertiseSection from "../sections/ExpertiseSection";
import CTASection from "../sections/CTASection";
import ContactSection from "../sections/ContactSection";

function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <ProductsSection />
      <ExpertiseSection />
      <CTASection />
      <ContactSection />
    </MainLayout>
  );
}

export default HomePage;