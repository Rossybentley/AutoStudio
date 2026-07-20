import "./Compare.css";

import { useState } from "react";

import { vehicles } from "../../data/vehicles";

export default function Compare() {
  const [firstId, setFirstId] = useState<number | null>(null);
  const [secondId, setSecondId] = useState<number | null>(null);

  const firstVehicle = vehicles.find((vehicle) => vehicle.id === firstId);

  const secondVehicle = vehicles.find((vehicle) => vehicle.id === secondId);

  return (
    <section className="compare-page">
      <div className="compare-header">
        <h1>Compare Vehicles</h1>

        <p>Compare performance, pricing and specifications side by side.</p>
      </div>

      <div className="compare-selectors">
        <select
          value={firstId ?? ""}
          onChange={(event) => setFirstId(Number(event.target.value))}
        >
          <option value="">Select first vehicle</option>

          {vehicles.map((vehicle) => (
            <option key={vehicle.id} value={vehicle.id}>
              {vehicle.brand} {vehicle.name}
            </option>
          ))}
        </select>

        <select
          value={secondId ?? ""}
          onChange={(event) => setSecondId(Number(event.target.value))}
        >
          <option value="">Select second vehicle</option>

          {vehicles.map((vehicle) => (
            <option key={vehicle.id} value={vehicle.id}>
              {vehicle.brand} {vehicle.name}
            </option>
          ))}
        </select>
      </div>

      {firstVehicle && secondVehicle && (
        <div className="comparison-table">
          <div className="comparison-row heading">
            <div></div>

            <div>{firstVehicle.name}</div>

            <div>{secondVehicle.name}</div>
          </div>

          <div className="comparison-row">
            <span>Horsepower</span>

            <span>{firstVehicle.horsepower} HP</span>

            <span>{secondVehicle.horsepower} HP</span>
          </div>

          <div className="comparison-row">
            <span>Top Speed</span>

            <span>{firstVehicle.topSpeed} MPH</span>

            <span>{secondVehicle.topSpeed} MPH</span>
          </div>

          <div className="comparison-row">
            <span>0–60 MPH</span>

            <span>{firstVehicle.acceleration}s</span>

            <span>{secondVehicle.acceleration}s</span>
          </div>

          <div className="comparison-row">
            <span>Drivetrain</span>

            <span>{firstVehicle.drivetrain}</span>

            <span>{secondVehicle.drivetrain}</span>
          </div>

          <div className="comparison-row">
            <span>Price</span>

            <span>{firstVehicle.price}</span>

            <span>{secondVehicle.price}</span>
          </div>
        </div>
      )}
    </section>
  );
}
