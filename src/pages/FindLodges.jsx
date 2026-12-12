
import { useState } from "react";
import { Link } from "react-router-dom";
import { lodges, formatPrice } from "../data/lodge";
import './FindLodges.css'
function FindLodges() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All locations");
  const [type, setType] = useState("All types");
  const [maxPrice, setMaxPrice] = useState("Any price");
  const [sortBy, setSortBy] = useState("name");

  const locations = [
    "All locations",
    ...new Set(lodges.map((lodge) => lodge.location))
  ];

  const filteredLodges = lodges.filter((lodge) => {
    const matchesSearch =
      lodge.name.toLowerCase().includes(search.toLowerCase()) ||
      lodge.location.toLowerCase().includes(search.toLowerCase());

    const matchesLocation =
      location === "All locations" ||
      lodge.location === location;

    const matchesType =
      type === "All types" ||
      lodge.type === type;

    const matchesPrice =
      maxPrice === "Any price" ||
      lodge.price <= Number(maxPrice);

    return (
      matchesSearch &&
      matchesLocation &&
      matchesType &&
      matchesPrice
    );
  });

  const sortedLodges = [...filteredLodges].sort((a, b) => {
    if (sortBy === "low") return a.price - b.price;
    if (sortBy === "high") return b.price - a.price;
    return a.name.localeCompare(b.name);
  });

  function clearFilters() {
    setSearch("");
    setLocation("All locations");
    setType("All types");
    setMaxPrice("Any price");
    setSortBy("name");
  }

  return (
    <section className="section listing-page">
      <h1>Find Student Accommodation</h1>

      <p>Search for accommodation around FUTO.</p>

      <p className="demo-notice">
        Demonstration listings only. Properties and prices
        have not been verified.
      </p>

      <div className="filter-container">

        <input
          type="text"
          placeholder="Search lodge or location"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        >
          {locations.map((place) => (
            <option key={place} value={place}>
              {place}
            </option>
          ))}
        </select>

        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
        >
          <option value="All types">All types</option>
          <option value="Self-contained">Self-contained</option>
          <option value="Shared Apartment">Shared Apartment</option>
        </select>

        <select
          value={maxPrice}
          onChange={(event) => setMaxPrice(event.target.value)}
        >
          <option value="Any price">Any price</option>
          <option value="200000">Up to ₦200,000</option>
          <option value="300000">Up to ₦300,000</option>
          <option value="400000">Up to ₦400,000</option>
          <option value="500000">Up to ₦500,000</option>
        </select>

        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="name">Sort by name</option>
          <option value="low">Lowest rent first</option>
          <option value="high">Highest rent first</option>
        </select>

        <button
          className="btn btn-secondary"
          onClick={clearFilters}
        >
          Clear Filters
        </button>

      </div>

      <h2>{sortedLodges.length} Accommodation Options Found</h2>

      <div className="lodge-grid">

        {sortedLodges.map((lodge) => (
          <article className="lodge-card" key={lodge.id}>
              <img
                src={lodge.image}
                alt={lodge.name}
                className="lodge-image"
               />

            <div className="lodge-placeholder">
              DEMONSTRATION PROPERTY PHOTO
            </div>

            <div className="lodge-info">
              <h3>{lodge.name}</h3>

              <p>{lodge.location}</p>

              <p>{lodge.type}</p>

              <strong>{formatPrice(lodge.price)} / year</strong>

              <Link
                to={`/lodge/${lodge.id}`}
                className="btn btn-primary"
              >
                View Details
              </Link>
            </div>

          </article>
        ))}

      </div>

      {sortedLodges.length === 0 && (
        <p className="empty-message">
          No accommodation matches your search.
          Try changing your filters.
        </p>
      )}

    </section>
  );
}

export default FindLodges;
