import "./BuildCard.css";
import { motion } from "framer-motion";
import { FaPalette, FaCog, FaTrash } from "react-icons/fa";
import type { SavedConfiguration } from "../../../utils/configurations";

interface BuildCardProps {
  build: SavedConfiguration;
  onRemove: (id: number) => void;
}

export default function BuildCard({ build, onRemove }: BuildCardProps) {
  return (
    <motion.article
      className="build-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
    >
      <img
        src={build.color.image}
        alt={build.vehicle.name}
        className="build-image"
      />
      <div className="build-info">
        <h3>{build.vehicle.brand}</h3>

        <h2>{build.vehicle.name}</h2>

        <div className="build-spec">
          <p>
            <FaPalette />
            {build.color.name}
          </p>

          <p>
            <FaCog />
            {build.wheel.name}
          </p>
        </div>

        <h1>${build.totalPrice.toLocaleString()}</h1>

        <button className="remove-build-btn" onClick={() => onRemove(build.id)}>
          <FaTrash />
          Remove Build
        </button>
      </div>
    </motion.article>
  );
}
