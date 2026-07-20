import type { Vehicle } from "../types/vehicle";

const FAVORITES_KEY = "autoStudio-favorites";

export function getFavorites(): Vehicle[] {
  const stored = localStorage.getItem(FAVORITES_KEY);

  return stored ? JSON.parse(stored) : [];
}

export function isFavorite(id: number): boolean {
  return getFavorites().some((vehicle) => vehicle.id === id);
}

export function addToFavorites(vehicle: Vehicle): boolean {
  const favorites = getFavorites();

  if (favorites.some((item) => item.id === vehicle.id)) {
    return false;
  }

  favorites.push(vehicle);

  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));

  window.dispatchEvent(new Event("favoritesUpdated"));

  return true;
}

export function removeFromFavorites(id: number): void {
  const updated = getFavorites().filter((vehicle) => vehicle.id !== id);

  localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));

  window.dispatchEvent(new Event("favoritesUpdated"));
}

export function toggleFavorite(vehicle: Vehicle): boolean {
  if (isFavorite(vehicle.id)) {
    removeFromFavorites(vehicle.id);
    return false;
  }

  addToFavorites(vehicle);
  return true;
}

export function clearFavorites(): void {
  localStorage.removeItem(FAVORITES_KEY);

  window.dispatchEvent(new Event("favoritesUpdated"));
}
