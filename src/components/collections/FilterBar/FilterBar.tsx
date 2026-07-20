import "./FilterBar.css";

interface FilterBarProps {
  search: string;
  selectedBrand: string;
  sort: string;

  onSearchChange: (value: string) => void;
  onBrandChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

const brands = [
  "All",
  "Porsche",
  "Ferrari",
  "Lamborghini",
  "McLaren",
  "BMW",
  "Mercedes",
  "Audi",
];

export default function FilterBar({
  search,
  selectedBrand,
  sort,
  onSearchChange,
  onBrandChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search vehicles..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <select
        value={selectedBrand}
        onChange={(e) => onBrandChange(e.target.value)}
      >
        {brands.map((brand) => (
          <option key={brand} value={brand}>
            {brand}
          </option>
        ))}
      </select>

      <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
        <option value="featured">Featured</option>

        <option value="price-low">Price: Low → High</option>

        <option value="price-high">Price: High → Low</option>

        <option value="horsepower">Highest Horsepower</option>
      </select>
    </div>
  );
}
