export default function Auth() {
  const isLoading = true;
  const isLogin = true;
    
  return (
    <form className="auth-form" >
      <h2>{isLogin ? "Login" : "Sign Up"}</h2>
      {!isLogin && (
        <>
          <input
            placeholder="Full Name"
            required
          />
          <select
          >
            <option value="user">Food Explorer (User)</option>
            <option value="owner">Restaurant Owner</option>
          </select>
          <input
            type="file"
            accept=".jpg,.jpeg,.png"
            required
          />
        </>
      )}

      <input
        type="email"
        placeholder="Email"
        required
      />
      <input
        type="password"
        placeholder="Password (min 6 chars)"
        required
      />

      <button type="submit" disabled={isLoading}>
        {isLoading ? "Please wait..." : isLogin ? "Login" : "Sign Up"}
      </button>

      <button
        type="button"
        className="btn-outline"
      >
        Switch to {isLogin ? "Sign Up" : "Login"}
      </button>
    </form>
  );
}