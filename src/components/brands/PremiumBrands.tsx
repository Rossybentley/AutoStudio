import "./PremiumBrands.css";
import { brands } from "../../data/brands";

export default function PremiumBrands() {
  return (
    <section className="premium-brands">
      <div className="section-heading">
        <span className="section-tag">Trusted Brands</span>

        <h2>Driven by the World's Finest Manufacturers</h2>

        <p>
          Explore an exclusive collection from the most prestigious automotive
          brands.
        </p>
      </div>

      <div className="brand-grid">
        {brands.map((brand) => (
          <div className="brand-card" key={brand.id}>
            <img src={brand.logo} alt={brand.name} />
          </div>
        ))}
      </div>
    </section>
  );
}
