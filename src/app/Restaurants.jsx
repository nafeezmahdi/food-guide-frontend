import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useHttpClient } from "../hooks/http-hook";

export default function Restaurants() {
  const { isLoading, error, sendRequest } = useHttpClient();
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [priceRange, setPriceRange] = useState("");

  useEffect(() => {
    const fetchRestaurants = async () => {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (cuisine) params.append("cuisine", cuisine);
      if (priceRange) params.append("priceRange", priceRange);

      try {
        const data = await sendRequest(
          `${import.meta.env.VITE_BACKEND_URL}/restaurants?${params.toString()}`
        );
        setRestaurants(data.restaurants);
      } catch (err) {
        console.log(err)
      }
    };
    fetchRestaurants();
  }, [sendRequest, search, cuisine, priceRange]);

  return (
    <section>
      <div className="filters">
        <input
          type="text"
          placeholder="Search name or address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="text"
          placeholder="Filter by cuisine (e.g. Italian)"
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
        />
        <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
          <option value="">All Prices</option>
          <option value="$">$</option>
          <option value="$$">$$</option>
          <option value="$$$">$$$</option>
          <option value="$$$$">$$$$</option>
        </select>
      </div>

      {error && <p className="error">{error}</p>}
      {isLoading && <p>Loading restaurants...</p>}

      {!isLoading && restaurants.length === 0 && (
        <p>No restaurants found.</p>
      )}

      <div className="grid">
        {restaurants.map((r) => (
          <Link to={`/restaurants/${r.id}`} key={r.id} className="card">
            <img
              src={`${import.meta.env.VITE_ASSET_URL}/${r.image}`}
              alt={r.name}
            />
            <div className="card-body">
              <div className="card-header">
                <h3>{r.name}</h3>
                <span className="badge">{r.priceRange}</span>
              </div>
              <p className="muted">
                {r.cuisine} • ★ {r.averageRating || "New"}
              </p>
              <p>{r.address}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}