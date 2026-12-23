import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth-context";
import { useHttpClient } from "../hooks/http-hook";

export default function Auth() {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const { isLoading, error, sendRequest } = useHttpClient();

  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });
  const [image, setImage] = useState(null);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      let data;
      if (isLogin) {
        data = await sendRequest(
          `${import.meta.env.VITE_BACKEND_URL}/users/login`,
          "POST",
          JSON.stringify({ email: form.email, password: form.password }),
          { "Content-Type": "application/json" }
        );
      } else {
        const formData = new FormData();
        formData.append("name", form.name);
        formData.append("email", form.email);
        formData.append("password", form.password);
        formData.append("role", form.role);
        formData.append("image", image);

        data = await sendRequest(
          `${import.meta.env.VITE_BACKEND_URL}/users/signup`,
          "POST",
          formData
        );
      }
      auth.login(data.userId, data.token, data.role, data.name);
      navigate("/");
    } catch (err) {
      console.log(err)
    }
  };

  return (
    <form className="auth-form" onSubmit={submitHandler}>
      <h2>{isLogin ? "Login" : "Sign Up"}</h2>
      {error && <p className="error">{error}</p>}

      {!isLogin && (
        <>
          <input
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="user">Food Explorer (User)</option>
            <option value="owner">Restaurant Owner</option>
          </select>
          <input
            type="file"
            accept=".jpg,.jpeg,.png"
            onChange={(e) => setImage(e.target.files[0])}
            required
          />
        </>
      )}

      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />
      <input
        type="password"
        placeholder="Password (min 6 chars)"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />

      <button type="submit" disabled={isLoading}>
        {isLoading ? "Please wait..." : isLogin ? "Login" : "Sign Up"}
      </button>

      <button
        type="button"
        className="btn-outline"
        onClick={() => setIsLogin((prev) => !prev)}
      >
        Switch to {isLogin ? "Sign Up" : "Login"}
      </button>
    </form>
  );
}