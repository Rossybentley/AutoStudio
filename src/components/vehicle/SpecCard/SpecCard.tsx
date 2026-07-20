import "./SpecCard.css";
import type { IconType } from "react-icons";

interface SpecCardProps {
  icon: IconType;
  label: string;
  value: string;
}
export default function SpecCard({ icon: Icon, label, value }: SpecCardProps) {
  return (
    <article className="spec-card">
      <div className="spec-icon">
        <Icon />
      </div>

      <h3>{value}</h3>

      <p>{label}</p>
    </article>
  );
}
