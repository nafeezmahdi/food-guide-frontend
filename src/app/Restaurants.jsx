import { useState } from "react";
import { Link } from "react-router-dom";

export default function Restaurants() {
  const [restaurants] = useState([]);

  return (
    <section>
      <div className="filters">
        <input
          type="text"
          placeholder="Search name or address..."
        />
        <input
          type="text"
          placeholder="Filter by cuisine (e.g. Italian)" />
              
         <select >
          <option value="">All Prices</option>
          <option value="$">$</option>
          <option value="$$">$$</option>
          <option value="$$$">$$$</option>
          <option value="$$$$">$$$$</option>
        </select>
      </div>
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