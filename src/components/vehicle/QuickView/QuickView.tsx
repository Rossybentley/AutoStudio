import "./QuickView.css";

import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

import type { Vehicle } from "../../../types/vehicle";

interface QuickViewProps {
  vehicle: Vehicle | null;
  onClose: () => void;
}

export default function QuickView({ vehicle, onClose }: QuickViewProps) {
  return (
    <AnimatePresence>
      {vehicle && (
        <motion.div
          className="quick-view-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="quick-view-modal"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={vehicle.image} alt={vehicle.name} />

            <div className="quick-view-content">
              <span>{vehicle.brand}</span>

              <h2>{vehicle.name}</h2>

              <p>{vehicle.description}</p>

              <div className="quick-view-specs">
                <div>
                  <strong>{vehicle.horsepower}</strong>
                  <small>Horsepower</small>
                </div>

                <div>
                  <strong>{vehicle.topSpeed}</strong>
                  <small>Top Speed</small>
                </div>

                <div>
                  <strong>{vehicle.acceleration}s</strong>
                  <small>0–60 MPH</small>
                </div>
              </div>

              <h3>{vehicle.price}</h3>

              <div className="quick-view-actions">
                <Link to={`/vehicle/${vehicle.id}`} className="primary-btn">
                  View Details
                </Link>

                <Link
                  to={`/configurator/${vehicle.id}`}
                  className="secondary-btn"
                >
                  Configure
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
