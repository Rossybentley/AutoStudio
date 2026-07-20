import "./SearchOverlay.css";

import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaSearch } from "react-icons/fa";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { vehicles } from "../../../data/vehicles";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  // for escape button
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // to prevent background scroll

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function handleClose() {
    setQuery("");
    onClose();
  }

  const filteredVehicles = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) return [];

    return vehicles
      .filter((vehicle) => {
        const haystack =
          `${vehicle.brand} ${vehicle.name} ${vehicle.description}`.toLowerCase();

        return haystack.includes(search);
      })
      .slice(0, 6);
  }, [query]);
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="search-modal"
            initial={{
              y: -60,
              opacity: 0,
              scale: 0.96,
            }}
            animate={{
              y: 0,
              opacity: 1,
              scale: 1,
            }}
            exit={{
              y: -40,
              opacity: 0,
            }}
            transition={{
              duration: 0.35,
            }}
          >
            <div className="search-header">
              <div className="search-input-wrapper">
                <FaSearch />

                <input
                  type="text"
                  placeholder="Search luxury vehicles..."
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <button className="close-search" onClick={handleClose}>
                <FaTimes />
              </button>
            </div>

            <div className="search-results">
              {query.length === 0 ? (
                <div className="search-placeholder">
                  <h2>Start typing to search</h2>

                  <p>Search by vehicle name, brand or model.</p>
                </div>
              ) : filteredVehicles.length === 0 ? (
                <div className="search-placeholder">
                  <h2>No results found</h2>

                  <p>Try searching for another brand or vehicle.</p>
                </div>
              ) : (
                <motion.div
                  className="search-list"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: { staggerChildren: 0.08 },
                    },
                  }}
                >
                  {filteredVehicles.map((vehicle) => (
                    <motion.div
                      key={vehicle.id}
                      variants={{
                        hidden: {
                          opacity: 0,
                          y: 20,
                        },
                        visible: {
                          opacity: 1,
                          y: 0,
                        },
                      }}
                    >
                      <Link
                        key={vehicle.id}
                        to={`/vehicle/${vehicle.id}`}
                        className="search-item"
                        onClick={handleClose}
                      >
                        <img src={vehicle.image} alt={vehicle.name} />
                        <div className="search-info">
                          <span>{vehicle.brand}</span>

                          <h3>{vehicle.name}</h3>

                          <p>{vehicle.price}</p>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
