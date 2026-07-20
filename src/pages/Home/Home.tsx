// import { Feature } from "framer-motion";
import WhyChoose from "../../components/features/WhyChoose";
import Hero from "../../components/hero/Hero";
import FeaturedVehicles from "../../components/vehicle/FeaturedVehicles/FeaturedVehicles";

function Home() {
  return (
    <div>
      <Hero />
      <FeaturedVehicles />
      <WhyChoose />
    </div>
  );
}

export default Home;
