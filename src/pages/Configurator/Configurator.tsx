import "./Configurator.css";

import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import type { Vehicle } from "../../types/vehicle";
import { saveConfiguration } from "../../utils/configurations";

import { vehicles } from "../../data/vehicles";

function createSavedConfiguration(
  vehicle: Vehicle,
  color: { name: string; value: string; image: string },
  wheel: { name: string; price: number },
  totalPrice: number,
) {
  return {
    id: Date.now(),
    vehicle,
    color,
    wheel,
    totalPrice,
    createdAt: new Date().toISOString(),
  };
}

export default function Configurator() {
  const { id } = useParams();

  const vehicle = vehicles.find((car) => car.id === Number(id));

  const defaultColor = vehicle?.colors?.[0] || {
    name: "",
    value: "",
    image: "",
  };
  const defaultWheel = vehicle?.wheels?.[0] || { name: "", price: 0 };

  const [selectedColor, setSelectedColor] = useState(defaultColor);
  const [selectedWheel, setSelectedWheel] = useState(defaultWheel);

  if (!vehicle) {
    return <h2>Vehicle not found.</h2>;
  }

  const basePrice = Number(vehicle.price.replace(/[$,]/g, ""));

  const totalPrice = basePrice + selectedWheel.price;

  function handleSaveConfiguration() {
    if (!vehicle) return;

    saveConfiguration(
      createSavedConfiguration(
        vehicle,
        selectedColor,
        selectedWheel,
        totalPrice,
      ),
    );

    toast.success(`${vehicle.name} build saved`);
  }

  return (
    <section className="configurator-page">
      <div className="configurator-container">
        {/* Header */}

        <div className="configurator-header">
          <span>{vehicle.brand}</span>

          <h1>{vehicle.name}</h1>

          <p>Customize your dream vehicle.</p>
        </div>

        <div className="configurator-layout">
          {/* Vehicle Preview */}

          <motion.div
            className="configurator-image"
            key={selectedColor.image}
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.5,
            }}
          >
            <img src={selectedColor.image} alt={vehicle.name} />
          </motion.div>

          {/* Options */}

          <div className="configurator-options">
            <div className="option-group">
              <h3>Exterior Color</h3>

              <div className="color-options">
                {vehicle.colors.map((color) => (
                  <button
                    key={color.name}
                    className={
                      selectedColor.name === color.name
                        ? "color active"
                        : "color"
                    }
                    style={{
                      background: color.value,
                    }}
                    onClick={() => setSelectedColor(color)}
                  />
                ))}
              </div>
            </div>

            <div className="option-group">
              <h3>Wheels</h3>

              {vehicle.wheels.map((wheel) => (
                <button
                  key={wheel.name}
                  className={
                    selectedWheel.name === wheel.name ? "wheel active" : "wheel"
                  }
                  onClick={() => setSelectedWheel(wheel)}
                >
                  <span>{wheel.name}</span>

                  <span>+${wheel.price.toLocaleString()}</span>
                </button>
              ))}
            </div>

            <div className="price-summary">
              <p>Total Price</p>

              <h2>${totalPrice.toLocaleString()}</h2>
            </div>

            <button
              className="save-build-btn"
              onClick={handleSaveConfiguration}
            >
              Save Build
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
