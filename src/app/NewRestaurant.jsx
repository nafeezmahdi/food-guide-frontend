import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth-context";
import { useHttpClient } from "../hooks/http-hook";

export default function NewRestaurant() {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const { isLoading, error, sendRequest } = useHttpClient();

  const [form, setForm] = useState({
    name: "",
    description: "",
    cuisine: "",
    address: "",
    priceRange: "$$",
  });
  const [image, setImage] = useState(null);

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    formData.append("image", image);

    try {
      await sendRequest(
        `${import.meta.env.VITE_BACKEND_URL}/restaurants`,
        "POST",
        formData,
        { Authorization: `Bearer ${auth.token}` }
      );
      navigate("/");
    } catch (err) {
      console.log(err)
    }
  };

  return (
    <form className="auth-form" onSubmit={submitHandler}>
      <h2>Add Restaurant</h2>
      {error && <p className="error">{error}</p>}
      <input
        placeholder="Restaurant Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        placeholder="Cuisine (e.g. Italian, Bangladeshi)"
        value={form.cuisine}
        onChange={(e) => setForm({ ...form, cuisine: e.target.value })}
        required
      />
      <input
        placeholder="Full Address (for map pin)"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
        required
      />
      <select
        value={form.priceRange}
        onChange={(e) => setForm({ ...form, priceRange: e.target.value })}
      >
        <option value="$">$ (Budget)</option>
        <option value="$$">$$ (Moderate)</option>
        <option value="$$$">$$$ (Upscale)</option>
        <option value="$$$$">$$$$ (Fine Dining)</option>
      </select>
      <textarea
        placeholder="Description (min 5 characters)"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        required
      />
      <input
        type="file"
        accept=".jpg,.jpeg,.png"
        onChange={(e) => setImage(e.target.files[0])}
        required
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Saving..." : "Create Restaurant"}
      </button>
    </form>
  );
}