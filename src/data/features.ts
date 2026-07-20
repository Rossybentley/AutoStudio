import type { Feature } from "../types/feature";

import { FaRocket, FaShieldAlt, FaBolt } from "react-icons/fa";

export const features: Feature[] = [
  {
    id: 1,
    title: "Unmatched Performance",
    description:
      "Explore the world's most powerful luxury vehicles engineered for precision and speed.",
    icon: FaRocket,
  },
  {
    id: 2,
    title: "Certified Quality",
    description:
      "Every vehicle is carefully selected and verified to meet premium standards.",
    icon: FaShieldAlt,
  },
  {
    id: 3,
    title: "Fast & Secure",
    description:
      "Experience a seamless digital journey from discovery to purchase.",
    icon: FaBolt,
  },
];
