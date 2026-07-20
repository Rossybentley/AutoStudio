import type { Vehicle } from "../types/vehicle";

const GARAGE_KEY = "autoStudio-garage";

export function getGarage(): Vehicle[] {
  const garage = localStorage.getItem(GARAGE_KEY);

  if (!garage) {
    return [];
  }

  return JSON.parse(garage);
}

// export function saveGarage(garage: Vehicle[]) {
//   localStorage.setItem(GARAGE_KEY, JSON.stringify(garage));
// }
export function saveGarage(garage: Vehicle[]) {
  localStorage.setItem(GARAGE_KEY, JSON.stringify(garage));
  window.dispatchEvent(new Event("garageUpdated"));
}

export function addToGarage(vehicle: Vehicle): boolean {
  const garage = getGarage();

  const alreadyExists = garage.some((car) => car.id === vehicle.id);

  if (alreadyExists) {
    return false;
  }

  garage.push(vehicle);

  saveGarage(garage);

  return true;
}
export function isInGarage(id: number): boolean {
  return getGarage().some((vehicle) => vehicle.id === id);
}
export function removeFromGarage(id: number) {
  const updatedGarage = getGarage().filter((vehicle) => vehicle.id !== id);

  saveGarage(updatedGarage);
}

// export function clearGarage() {
//   localStorage.removeItem(GARAGE_KEY);
// }
export function clearGarage() {
  localStorage.removeItem(GARAGE_KEY);
  window.dispatchEvent(new Event("garageUpdated"));
}
