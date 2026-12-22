import Map from "../components/Map";

export default function RestaurantDetail() {
  const auth = true;
  const restaurant = null;
  const isOwner = true;

  return (
    <div className="detail-page">
      <div className="detail-hero">
        <img
          src={`${import.meta.env.VITE_ASSET_URL}/${restaurant.image}`}
          alt={restaurant.name}
        />
        <div>
          <h1>{restaurant.name}</h1>
          <p className="muted">
            {restaurant.cuisine} • {restaurant.priceRange} • ★{" "}
            {restaurant.averageRating || "No ratings yet"}
          </p>
          <p>{restaurant.description}</p>
          <p>
            <strong>Address:</strong> {restaurant.address}
          </p>
          {isOwner && (
            <button className="btn-danger" >
              Delete Restaurant
            </button>
          )}
        </div>
      </div>

      <Map center={restaurant.location} title={restaurant.name} />

      <section className="section">
        <h2>Menu</h2>
        {restaurant.menuItems.length === 0 ? (
          <p className="muted">No menu items yet.</p>
        ) : (
          <div className="list">
            {restaurant.menuItems.map((item) => (
              <div key={item.id} className="list-item">
                <div>
                  <strong>{item.name}</strong> ({item.category}) — ${item.price}
                  <p className="muted">{item.description}</p>
                </div>
                {isOwner && (
                  <button
                    className="btn-danger"
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {isOwner && (
          <form className="inline-form" >
            <h3>Add Menu Item</h3>
            <input
              placeholder="Dish name"
              required
            />
            <input
              placeholder="Category (e.g. Main Course)"
              required
            />
            <input
              type="number"
              placeholder="Price"
              required
            />
            <input
              placeholder="Description"
              required
            />
            <button type="submit">Add Dish</button>
          </form>
        )}
      </section>

      <section className="section">
        <h2>Reviews</h2>
        {restaurant.reviews.length === 0 ? (
          <p className="muted">No reviews yet.</p>
        ) : (
          <div className="list">
            {restaurant.reviews.map((rev) => (
              <div key={rev.id} className="list-item">
                <div>
                  <strong>{rev.author?.name || "User"}</strong> • ★ {rev.rating}
                  <p>{rev.comment}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {auth.isLoggedIn && (
          <form className="inline-form" >
            <h3>Leave a Review</h3>
            <select>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} Stars
                </option>
              ))}
            </select>
            <textarea
              placeholder="Write your review..."
              required
            />
            <button type="submit">Submit Review</button>
          </form>
        )}
      </section>
    </div>
  );
}