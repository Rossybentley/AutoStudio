import "../FeaturedCard/FeaturedCard.css";

import type { Feature } from "../../../types/feature";

interface FeatureCardProps {
  feature: Feature;
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = feature.icon;

  return (
    <article className="feature-card">
      <div className="feature-icon">
        <Icon />
      </div>

      <h3>{feature.title}</h3>

      <p>{feature.description}</p>
    </article>
  );
}
