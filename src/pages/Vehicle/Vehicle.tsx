import "./Vehicle.css";
import {
  FaArrowLeft,
  FaBolt,
  FaTachometerAlt,
  FaStopwatch,
  FaCar,
} from "react-icons/fa";
import { Link, useNavigate, useParams } from "react-router-dom";
import { vehicles } from "../../data/vehicles";
import { motion } from "framer-motion";
import SpecCard from "../../components/vehicle/SpecCard/SpecCard";
import { addToGarage } from "../../utils/garage";
import { addToCompare } from "../../utils/compare";
import { toast } from "sonner";

export default function Vehicle() {
  const navigate = useNavigate();
  const { id } = useParams();

  const vehicle = vehicles.find((car) => car.id === Number(id));

  if (!vehicle) {
    return <h2>Vehicle not found.</h2>;
  }
  const specs = [
    {
      icon: FaBolt,
      label: "Horsepower",
      value: `${vehicle.horsepower} HP`,
    },
    {
      icon: FaTachometerAlt,
      label: "Top Speed",
      value: `${vehicle.topSpeed} MPH`,
    },
    {
      icon: FaStopwatch,
      label: "0–60 MPH",
      value: `${vehicle.acceleration}s`,
    },
    {
      icon: FaCar,
      label: "Drivetrain",
      value: vehicle.drivetrain,
    },
  ];

  function handleAddToGarage() {
    const added = addToGarage(vehicle!);

    if (added) {
      toast.success(`${vehicle!.name} added to Garage.`);
    } else {
      toast.info(`${vehicle!.name} is already in your Garage.`);
    }
  }

  function handleCompareVehicle() {
    const added = addToCompare(vehicle!);
    navigate("/compare");

    if (added) {
      toast.success(`${vehicle!.name} added to Compare.`);
    } else {
      toast.info(`${vehicle!.name} is already in Compare.`);
    }
  }
  return (
    <section className="vehicle-page">
      <div className="vehicle-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FaArrowLeft />
          <span>Go Back</span>
        </button>

        <div className="vehicle-header">
          <span className="vehicle-details-brand">{vehicle.brand}</span>

          <h1>{vehicle.name}</h1>

          <p className="vehicle-details-price">{vehicle.price}</p>
        </div>

        <motion.div
          className="vehicle-hero"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="vehicle-main-image"
          />
        </motion.div>

        <div className="spec-grid">
          {specs.map((spec) => (
            <SpecCard
              key={spec.label}
              icon={spec.icon}
              label={spec.label}
              value={spec.value}
            />
          ))}
        </div>

        <div className="vehicle-details-content">
          <div className="vehicle-details-description">
            <h2>About this Vehicle</h2>
            <p>{vehicle.description}</p>
          </div>

          <aside className="vehicle-sidebar">
            <div className="action-card">
              <h3>{vehicle.price}</h3>

              <Link
                to={`../configurator/${vehicle.id}`}
                className="primary-action"
              >
                Configure Vehicle
              </Link>

              <button className="secondary-action" onClick={handleAddToGarage}>
                Add to Garage
              </button>

              <button
                className="secondary-action"
                onClick={handleCompareVehicle}
              >
                Compare Vehicle
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
