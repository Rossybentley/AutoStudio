import type { Vehicle } from "../types/vehicle";

const STORAGE_KEY = "autoStudio-configurations";

export interface SavedConfiguration {
  id: number;

  vehicle: Vehicle;

  color: {
    name: string;
    value: string;
    image: string;
  };

  wheel: {
    name: string;
    price: number;
  };

  totalPrice: number;

  createdAt: string;
}

export function getConfigurations(): SavedConfiguration[] {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    return [];
  }

  return JSON.parse(stored);
}

export function saveConfiguration(configuration: SavedConfiguration) {
  const configurations = getConfigurations();

  configurations.push(configuration);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(configurations));
}

export function removeConfiguration(id: number) {
  const configurations = getConfigurations().filter(
    (config) => config.id !== id,
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(configurations));
}
