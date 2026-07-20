import "./VehicleCard.css";

import { motion } from "framer-motion";
import { FaArrowRight, FaCar, FaHeart, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";

import type { Vehicle } from "../../../types/vehicle";

import {
  addToGarage,
  removeFromGarage,
  isInGarage,
} from "../../../utils/garage";

import {
  isFavorite,
  toggleFavorite as toggleFavoriteStatus,
} from "../../../utils/favorites";

interface VehicleCardProps {
  vehicle: Vehicle;
  onRemove?: (id: number) => void;
}

export default function VehicleCard({ vehicle, onRemove }: VehicleCardProps) {
  const [saved, setSaved] = useState(() => isInGarage(vehicle.id));
  const [favorite, setFavorite] = useState(() => isFavorite(vehicle.id));

  function handleFavoriteClick() {
    const added = toggleFavoriteStatus(vehicle);
    setFavorite(added);

    if (added) {
      addToGarage(vehicle);
      setSaved(true);
      toast.success(`${vehicle.name} added to Favorites and Garage.`);
    } else {
      toast.info(`${vehicle.name} removed from Favorites.`);
    }
  }

  function handleGarageToggle() {
    if (saved) {
      removeFromGarage(vehicle.id);
      toast.info(`${vehicle.name} removed from Garage`);
      setSaved(false);
      return;
    }

    addToGarage(vehicle);
    toast.success(`${vehicle.name} added to Garage`);
    setSaved(true);
  }

  function handleRemoveClick() {
    onRemove?.(vehicle.id);
  }

  return (
    <motion.article
      className="vehicle-card"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <div className="card-actions">
        {onRemove ? (
          <button
            className="remove-overlay-btn"
            onClick={handleRemoveClick}
            aria-label={`Remove ${vehicle.name} from favorites`}
          >
            <FaTrash />
          </button>
        ) : (
          <button
            className={`favorite-btn ${favorite ? "saved" : ""}`}
            onClick={handleFavoriteClick}
            aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
            aria-pressed={favorite}
          >
            <FaHeart />
          </button>
        )}

        <button
          className={`garage-btn ${saved ? "saved" : ""}`}
          onClick={handleGarageToggle}
          aria-label={saved ? "Remove from garage" : "Add to garage"}
          aria-pressed={saved}
        >
          <FaCar />
        </button>
      </div>

      <div className="vehicle-image">
        <img src={vehicle.image} alt={vehicle.name} loading="lazy" />
      </div>

      <div className="vehicle-content">
        <span className="vehicle-brand">{vehicle.brand}</span>

        <h2 className="vehicle-title">{vehicle.name}</h2>

        <p className="vehicle-description">{vehicle.description}</p>

        <div className="vehicle-specs">
          <span>{vehicle.horsepower} HP</span>
          <span>{vehicle.topSpeed} MPH</span>
          <span>{vehicle.acceleration}s</span>
        </div>

        <div className="vehicle-footer">
          <p className="vehicle-price">{vehicle.price}</p>

          <div className="vehicle-actions">
            <Link to={`/vehicle/${vehicle.id}`} className="details-btn">
              View Details
              <FaArrowRight />
            </Link>

            {/* {onRemove && (
              <button
                className="remove-btn"
                onClick={handleRemoveClick}
                aria-label={`Remove ${vehicle.name} from garage`}
              >
                <FaTrash />
              </button>
            )} */}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
