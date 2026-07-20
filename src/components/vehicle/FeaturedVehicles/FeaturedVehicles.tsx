import "./FeaturedVehicles.css";

import { motion } from "framer-motion";

import { vehicles } from "../../../data/vehicles";

import VehicleCard from "../VehicleCard/VehicleCard";

import { fadeUp } from "../../../animations/fadeUp";

function FeaturedVehicles() {
  return (
    <section className="featured-vehicles">
      <motion.div
        className="section-heading"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <p className="section-tag">Featured Collection</p>

        <h2>Discover Exceptional Vehicles</h2>

        <p className="section-description">
          Hand-picked performance cars from the world's most prestigious
          automotive brands.
        </p>
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="vehicle-grid"
      >
        {vehicles.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </motion.div>
    </section>
  );
}

export default FeaturedVehicles;
