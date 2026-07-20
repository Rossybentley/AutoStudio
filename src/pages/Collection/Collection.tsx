import "./Collection.css";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import { vehicles } from "../../data/vehicles";

import VehicleCard from "../../components/vehicle/VehicleCard/VehicleCard";
import FilterBar from "../../components/collections/FilterBar/FilterBar";

export default function Collection() {
  const [search, setSearch] = useState("");

  const [selectedBrand, setSelectedBrand] = useState("All");

  const [sort, setSort] = useState("featured");

  const filteredVehicles = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = vehicles.filter((v) => {
      const matchesBrand = selectedBrand === "All" || v.brand === selectedBrand;

      const haystack = `${v.name} ${v.brand} ${v.description}`.toLowerCase();
      const matchesSearch = !query || haystack.includes(query);

      return matchesBrand && matchesSearch;
    });

    if (sort === "price-low") {
      result.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sort === "price-high") {
      result.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    } else if (sort === "horsepower") {
      result.sort((a, b) => b.horsepower - a.horsepower);
    }

    return result;
  }, [search, selectedBrand, sort]);

  function parsePrice(price: string) {
    return Number(price.replace(/[^0-9.-]+/g, ""));
  }
  return (
    <section className="collection-page">
      <div className="collection-container">
        <div className="collection-header">
          <span className="collection-tag">Luxury Collection</span>

          <h1>
            Discover Extraordinary
            <br />
            Performance
          </h1>

          <p>
            Explore an exclusive collection of the world's finest luxury
            performance vehicles engineered for speed, precision and
            craftsmanship.
          </p>
        </div>

        <FilterBar
          search={search}
          selectedBrand={selectedBrand}
          sort={sort}
          onSearchChange={setSearch}
          onBrandChange={setSelectedBrand}
          onSortChange={setSort}
        />
        <div className="collection-results">
          <p>
            Showing <strong>{filteredVehicles.length}</strong>
            {""} vehicle
            {filteredVehicles.length !== 1 ? "s" : ""}
          </p>
        </div>
        <motion.div className="collection-grid" layout>
          {filteredVehicles.length > 0 ? (
            filteredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))
          ) : (
            <div className="no-results">
              <h2>No Vehicles Found</h2>

              <p>
                We couldn't find any vehicles matching your search or filters.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
