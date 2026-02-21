import { Header } from "./components/Header";
import { DiscoverSection } from "./sections/Discover/DiscoverSection";
import { HeroSection } from "./sections/Hero/HeroSection";
import { MenuSection } from "./sections/Menu/MenuSection";
import { AdvantagesSection } from "./sections/Advantages/AdvantagesSection";
import { OrderNowSection } from "./sections/OrderNow/OrderNowSection";
import { ReviewsSection } from "./sections/ReviewsSection/ReviewsSection";
import { ContactSection } from "./sections/Contact/ContactSection";
import { Footer } from "./components/Footer";

export const App = () => {
  return (
    <div className="relative">
      <Header />
      <HeroSection />
      <DiscoverSection />
      <MenuSection />
      <AdvantagesSection />
      <OrderNowSection />
      <ReviewsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};
