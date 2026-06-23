import HeroBlock from "../components/HeroBlock";
import Features from "../components/Features";
import Listings from "../components/Listings";
import PopularProducts from "../components/PopularProducts";
import EmailSignup from "../components/EmailSignup";
import AboutSection from "../components/AboutSection";

export default function Home() {
  return (
    <>
      <HeroBlock />
      <Features />
      <Listings />
      <PopularProducts />
      <EmailSignup />
      <AboutSection />
    </>
  );
}