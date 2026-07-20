import "./Favorites.css";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import VehicleCard from "../../components/vehicle/VehicleCard/VehicleCard";

import type { Vehicle } from "../../types/vehicle";

import {
  getFavorites,
  removeFromFavorites,
  clearFavorites,
} from "../../utils/favorites";

export default function Favorites() {
  const [favorites, setFavorites] = useState<Vehicle[]>([]);

  useEffect(() => {
    loadFavorites();

    const handleFavoritesUpdated = () => {
      loadFavorites();
    };

    window.addEventListener("favoritesUpdated", handleFavoritesUpdated);

    return () => {
      window.removeEventListener("favoritesUpdated", handleFavoritesUpdated);
    };
  }, []);

  function loadFavorites() {
    setFavorites(getFavorites());
  }

  function handleRemove(id: number) {
    removeFromFavorites(id);

    loadFavorites();

    toast.success("Vehicle removed from Favorites.");
  }

  function handleClearFavorites() {
    clearFavorites();

    loadFavorites();

    toast.success("Favorites cleared.");
  }

  if (favorites.length === 0) {
    return (
      <section className="favorites-page">
        <div className="empty-favorites">
          <h1>No Favorites Yet</h1>

          <p>Save your favorite luxury vehicles and they'll appear here.</p>

          <Link to="/collection" className="browse-btn">
            Browse Collection
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="favorites-page">
      <div className="favorites-header">
        <div>
          <h1>My Favorites</h1>

          <p>Your favorite performance vehicles.</p>
        </div>

        <button className="clear-btn" onClick={handleClearFavorites}>
          Clear Favorites
        </button>
      </div>

      <div className="favorites-grid">
        {favorites.map((vehicle) => (
          <VehicleCard
            key={vehicle.id}
            vehicle={vehicle}
            onRemove={handleRemove}
          />
        ))}
      </div>
    </section>
  );
}
