import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth-context";
import { useHttpClient } from "../hooks/http-hook";
import Map from "../components/Map";

export default function RestaurantDetail() {
  const { rid } = useParams();
  const navigate = useNavigate();
  const auth = useContext(AuthContext);
  const { isLoading, error, sendRequest } = useHttpClient();

  const [restaurant, setRestaurant] = useState(null);
  const [menuForm, setMenuForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
  });
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });

  const loadRestaurant = async () => {
    try {
      const data = await sendRequest(
        `${import.meta.env.VITE_BACKEND_URL}/restaurants/${rid}`
      );
      setRestaurant(data.restaurant);
    } catch (err) {
      console.log(err)

    }
  };

  useEffect(() => {
    loadRestaurant();
  }, [rid]);

  const handleDeleteRestaurant = async () => {
    try {
      await sendRequest(
        `${import.meta.env.VITE_BACKEND_URL}/restaurants/${rid}`,
        "DELETE",
        null,
        { Authorization: `Bearer ${auth.token}` }
      );
      navigate("/");
    } catch (err) {
      console.log(err)

    }
  };

  const handleAddMenu = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.entries(menuForm).forEach(([k, v]) => formData.append(k, v));

      await sendRequest(
        `${import.meta.env.VITE_BACKEND_URL}/menu/restaurant/${rid}`,
        "POST",
        formData,
        { Authorization: `Bearer ${auth.token}` }
      );
      setMenuForm({ name: "", description: "", price: "", category: "" });
      loadRestaurant();
    } catch (err) {
      console.log(err)

    }
  };

  const handleDeleteMenu = async (mid) => {
    try {
      await sendRequest(
        `${import.meta.env.VITE_BACKEND_URL}/menu/${mid}`,
        "DELETE",
        null,
        { Authorization: `Bearer ${auth.token}` }
      );
      loadRestaurant();
    } catch (err) {
      console.log(err)

    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    try {
      await sendRequest(
        `${import.meta.env.VITE_BACKEND_URL}/reviews/restaurant/${rid}`,
        "POST",
        JSON.stringify(reviewForm),
        {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth.token}`,
        }
      );
      setReviewForm({ rating: 5, comment: "" });
      loadRestaurant();
    } catch (err) {
      console.log(err)
    }
  };

  if (isLoading && !restaurant) return <p>Loading...</p>;
  if (!restaurant) return <p className="error">{error || "Not found."}</p>;

  const isOwner = auth.userId === restaurant.owner;

  return (
    <div className="detail-page">
      {error && <p className="error">{error}</p>}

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
            <button className="btn-danger" onClick={handleDeleteRestaurant}>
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
                    onClick={() => handleDeleteMenu(item.id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {isOwner && (
          <form className="inline-form" onSubmit={handleAddMenu}>
            <h3>Add Menu Item</h3>
            <input
              placeholder="Dish name"
              value={menuForm.name}
              onChange={(e) =>
                setMenuForm({ ...menuForm, name: e.target.value })
              }
              required
            />
            <input
              placeholder="Category (e.g. Main Course)"
              value={menuForm.category}
              onChange={(e) =>
                setMenuForm({ ...menuForm, category: e.target.value })
              }
              required
            />
            <input
              type="number"
              placeholder="Price"
              value={menuForm.price}
              onChange={(e) =>
                setMenuForm({ ...menuForm, price: e.target.value })
              }
              required
            />
            <input
              placeholder="Description"
              value={menuForm.description}
              onChange={(e) =>
                setMenuForm({ ...menuForm, description: e.target.value })
              }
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
          <form className="inline-form" onSubmit={handleAddReview}>
            <h3>Leave a Review</h3>
            <select
              value={reviewForm.rating}
              onChange={(e) =>
                setReviewForm({ ...reviewForm, rating: Number(e.target.value) })
              }
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} Stars
                </option>
              ))}
            </select>
            <textarea
              placeholder="Write your review..."
              value={reviewForm.comment}
              onChange={(e) =>
                setReviewForm({ ...reviewForm, comment: e.target.value })
              }
              required
            />
            <button type="submit">Submit Review</button>
          </form>
        )}
      </section>
    </div>
  );
}