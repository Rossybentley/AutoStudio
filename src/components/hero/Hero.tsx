import "./Hero.css";
import { motion } from "framer-motion";
import { fadeUp } from "../../animations/fadeUp";
import heroCar from "../../assets/images/hero-car.png";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-decoration hero-decoration-1"></div>
      <div className="hero-decoration hero-decoration-2"></div>
      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="hero-badge">2026 Collection</span>

          <motion.h1 variants={fadeUp} initial="hidden" animate="visible">
            Luxury Performance
            <br />
            Crafted For
            <br />
            Modern Drivers
          </motion.h1>

          <p>
            Explore luxury vehicles and find the perfect match for your
            lifestyle.
          </p>

          <div className="hero-buttons">
            <Link to="/collection">
              <motion.button
                className="primary-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Collection
              </motion.button>
            </Link>
            <Link to="/compare">
              <motion.button
                className="secondary-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Compare Vehicles
              </motion.button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: 150 }}
          animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 1 },
            x: { duration: 1 },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <img src={heroCar} alt="Luxury Car" loading="lazy" />
        </motion.div>
      </div>

      <motion.div
        className="hero-stats"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <div className="stat">
          <h2>500+</h2>
          <p>Luxury Vehicles</p>
        </div>

        <div className="stat">
          <h2>18</h2>
          <p>Brands</p>
        </div>

        <div className="stat">
          <h2>24/7</h2>
          <p>Concierge Support</p>
        </div>
      </motion.div>

      <div className="scroll-indicator">
        <span></span>
      </div>
    </section>
  );
}
export default Hero;
