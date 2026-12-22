export default function NewRestaurant() {
    const isLoading = true;

  return (
    <form className="auth-form" >
      <h2>Add Restaurant</h2>
      <input
        placeholder="Restaurant Name"
        required
      />
      <input
        placeholder="Cuisine (e.g. Italian, Bangladeshi)"
        required
      />
      <input
        placeholder="Full Address (for map pin)"
        required
      />
      <select
      >
        <option value="$">$ (Budget)</option>
        <option value="$$">$$ (Moderate)</option>
        <option value="$$$">$$$ (Upscale)</option>
        <option value="$$$$">$$$$ (Fine Dining)</option>
      </select>
      <textarea
        placeholder="Description (min 5 characters)"
        required
      />
      <input
        type="file"
        accept=".jpg,.jpeg,.png"
        required
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Saving..." : "Create Restaurant"}
      </button>
    </form>
  );
}