import "./WhyChoose/WhyChoose.css";
import { features } from "../../data/features";
import FeatureCard from "./FeaturedCard/FeaturedCard";

export default function WhyChoose() {
  return (
    <section className="why-choose">
      <div className="section-heading">
        <span className="section-tag">Why Choose AutoStudio</span>

        <h2>Luxury Meets Innovation</h2>

        <p>
          Discover premium vehicles backed by exceptional performance and
          world-class quality.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>
    </section>
  );
}
