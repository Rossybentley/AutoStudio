import type { Vehicle } from "../types/vehicle";

import porsche911 from "../assets/images/porsche911.png";
import ferrariF40 from "../assets/images/ferrariF40.png";
import bmwM4 from "../assets/images/bmwM4.png";
// additional car images (unused imports removed)

export const vehicles: Vehicle[] = [
  {
    id: 1,
    name: "911 GT3",
    brand: "Porsche",

    image: porsche911,

    description: "Naturally aspirated precision built for the track.",

    price: "$182,900",

    horsepower: 510,
    topSpeed: 198,
    acceleration: 3.2,

    drivetrain: "AWD",

    colors: [
      {
        name: "Black",
        value: "#000000",
        image: porsche911,
      },

      {
        name: "Red",
        value: "#dc2626",
        image: porsche911,
      },

      {
        name: "White",
        value: "#ffffff",
        image: porsche911,
      },
    ],

    wheels: [
      {
        name: "Sport Wheels",
        price: 0,
      },

      {
        name: "Performance Wheels",
        price: 5000,
      },

      {
        name: "Luxury Wheels",
        price: 8000,
      },
    ],
  },
  {
    id: 2,
    name: "F40",
    brand: "Ferrari",
    image: ferrariF40,
    description: "The last Ferrari personally approved by Enzo himself.",
    price: "$1,200,000",
    horsepower: 471,
    topSpeed: 201,
    acceleration: 3.8,
    drivetrain: "AWD",
    colors: [
      {
        name: "Rosso Corsa",
        value: "#dc2626",
        image: ferrariF40,
      },
      {
        name: "Nero Daytona",
        value: "#1f2937",
        image: ferrariF40,
      },
    ],
    wheels: [
      {
        name: "Classic Wheels",
        price: 0,
      },
      {
        name: "Racing Wheels",
        price: 10000,
      },
    ],
  },
  {
    id: 3,
    name: "M4 Competition",
    brand: "BMW",
    image: bmwM4,
    description: "Twin-turbo performance with everyday usability.",
    price: "$89,500",
    horsepower: 503,
    topSpeed: 180,
    acceleration: 3.8,
    drivetrain: "AWD",
    colors: [
      {
        name: "Black",
        value: "#000000",
        image: bmwM4,
      },
      {
        name: "Blue",
        value: "#2563eb",
        image: bmwM4,
      },
      {
        name: "White",
        value: "#ffffff",
        image: bmwM4,
      },
    ],
    wheels: [
      {
        name: "Standard Wheels",
        price: 0,
      },
      {
        name: "M Sport Wheels",
        price: 3500,
      },
      {
        name: "Forged Wheels",
        price: 7000,
      },
    ],
  },
];
