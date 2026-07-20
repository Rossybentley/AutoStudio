import "./Garage.css";

import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import GarageVehicleCard from "../../components/garage/GarageVehicleCard/GarageVehicleCard";
import BuildCard from "./BuildCard/BuildCard";

import type { Vehicle } from "../../types/vehicle";
import type { SavedConfiguration } from "../../utils/configurations";

import { getGarage, clearGarage, removeFromGarage } from "../../utils/garage";

import {
  getConfigurations,
  removeConfiguration,
} from "../../utils/configurations";

export default function Garage() {
  // ============================
  // State
  // ============================

  const [garage, setGarage] = useState<Vehicle[]>(() => getGarage());
  const [builds, setBuilds] = useState<SavedConfiguration[]>(() =>
    getConfigurations(),
  );

  // ============================
  // Vehicle Actions
  // ============================

  function handleRemoveVehicle(id: number) {
    removeFromGarage(id);

    setGarage(getGarage());

    toast.success("Vehicle removed from Garage.");
  }

  function handleClearGarage() {
    clearGarage();

    setGarage(getGarage());

    toast.success("Garage cleared successfully.");
  }

  // ============================
  // Build Actions
  // ============================

  function handleRemoveBuild(id: number) {
    removeConfiguration(id);

    setBuilds((previousBuilds) =>
      previousBuilds.filter((build) => build.id !== id),
    );

    toast.success("Configuration removed.");
  }

  // ============================
  // Empty State
  // ============================

  if (garage.length === 0 && builds.length === 0) {
    return (
      <section className="garage-page">
        <div className="empty-garage">
          <h1>Your Garage is Empty</h1>

          <p>Browse our luxury collection and save your favorite vehicles.</p>

          <Link to="/collection" className="browse-btn">
            Browse Collection
          </Link>
        </div>
      </section>
    );
  }

  // ============================
  // UI
  // ============================

  return (
    <section className="garage-page">
      <div className="garage-header">
        <div>
          <h1>My Garage</h1>

          <p>Your saved vehicles and custom builds.</p>
        </div>

        {garage.length > 0 && (
          <button className="clear-btn" onClick={handleClearGarage}>
            Clear Garage
          </button>
        )}
      </div>

      {/* =========================
          Saved Vehicles
      ========================== */}

      {garage.length > 0 && (
        <>
          <div className="section-title">
            <h2>Saved Vehicles</h2>
          </div>

          <div className="garage-grid">
            {garage.map((vehicle) => (
              <GarageVehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onRemove={handleRemoveVehicle}
              />
            ))}
          </div>
        </>
      )}

      {/* =========================
          Saved Builds
      ========================== */}

      {builds.length > 0 && (
        <>
          <div className="section-title">
            <h2>Saved Configurations</h2>
          </div>

          <div className="garage-grid">
            {builds.map((build) => (
              <BuildCard
                key={build.id}
                build={build}
                onRemove={handleRemoveBuild}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
