import "./GarageVehicleCard.css";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { FaTrash, FaCog, FaArrowRight } from "react-icons/fa";

import type { Vehicle } from "../../../types/vehicle";

interface GarageVehicleCardProps {
  vehicle: Vehicle;
  onRemove: (id: number) => void;
}

export default function GarageVehicleCard({
  vehicle,
  onRemove,
}: GarageVehicleCardProps) {
  return (
    <motion.article
      className="garage-card"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <div className="garage-image-wrapper">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="garage-card-image"
          loading="lazy"
        />
      </div>
      <div className="garage-card-content">
        <span className="garage-brand">{vehicle.brand}</span>

        <h2>{vehicle.name}</h2>

        <p className="garage-description">{vehicle.description}</p>

        <div className="garage-specs">
          <span>{vehicle.horsepower} HP</span>

          <span>{vehicle.topSpeed} MPH</span>

          <span>{vehicle.acceleration}s</span>
        </div>

        <div className="garage-footer">
          <h3>{vehicle.price}</h3>

          <div className="garage-actions">
            <Link to={`/vehicle/${vehicle.id}`} className="garage-view-btn">
              <FaArrowRight />
              Details
            </Link>

            <Link
              to={`/configurator/${vehicle.id}`}
              className="garage-config-btn"
            >
              <FaCog />
              Configure
            </Link>

            <button
              onClick={() => onRemove(vehicle.id)}
              className="garage-remove-btn"
            >
              <FaTrash />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
