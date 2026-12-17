import Home from "@/components/Home/home";
import BrandsMarquee from "@/components/Brands/Brands";
import CategoriesSection from "@/components/Categories/Categories";
import ServicesSection from "@/components/Services/Services";
import RentalProcess from "@/components/RentalProcess/RentalProcess";
import AboutSection from "@/components/AboutUs/About";
import Testimonials from "@/components/Testimonials/Testimonials";
import CallToAction from "@/components/CTA/CallToAction";

export default function HomePage() {
  return (
    <main>
      <Home/>
      <BrandsMarquee />
      <AboutSection/>   
      <CategoriesSection/>
      <ServicesSection />
      <RentalProcess/>
      <Testimonials/>
      <CallToAction/>
      {/* <ContactPage/> */}
    </main>
  );
}