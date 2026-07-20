export interface Vehicle {
  id: number;
  name: string;
  brand: string;
  image: string;

  description: string;

  price: string;

  horsepower: number;

  topSpeed: number;

  acceleration: number;
  drivetrain: string;

  colors: {
    name: string;
    value: string;
    image: string;
  }[];
  wheels: {
    name: string;
    price: number;
  }[];
}
