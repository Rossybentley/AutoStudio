import type { Vehicle } from "../types/vehicle";

const COMPARE_KEY = "autoStudio-compare";

export function getCompare(): Vehicle[] {
  const stored = localStorage.getItem(COMPARE_KEY);

  if (!stored) {
    return [];
  }

  try {
    return JSON.parse(stored) as Vehicle[];
  } catch {
    localStorage.removeItem(COMPARE_KEY);
    return [];
  }
}

export function saveCompare(vehicles: Vehicle[]): void {
  localStorage.setItem(COMPARE_KEY, JSON.stringify(vehicles));
  window.dispatchEvent(new Event("compareUpdated"));
}

export function isInCompare(id: number): boolean {
  return getCompare().some((vehicle) => vehicle.id === id);
}

export function addToCompare(vehicle: Vehicle): boolean {
  const compare = getCompare();

  if (compare.some((item) => item.id === vehicle.id)) {
    return false;
  }

  if (compare.length >= 2) {
    compare.shift();
  }

  compare.push(vehicle);
  saveCompare(compare);

  return true;
}

export function removeFromCompare(id: number): void {
  const updated = getCompare().filter((vehicle) => vehicle.id !== id);
  saveCompare(updated);
}

export function toggleCompare(vehicle: Vehicle): boolean {
  if (isInCompare(vehicle.id)) {
    removeFromCompare(vehicle.id);
    return false;
  }

  return addToCompare(vehicle);
}

export function clearCompare(): void {
  localStorage.removeItem(COMPARE_KEY);
  window.dispatchEvent(new Event("compareUpdated"));
}
