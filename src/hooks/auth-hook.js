import { useState, useCallback, useEffect } from "react";

let logoutTimer;

function getStoredAuth() {
  try {
    const stored = JSON.parse(localStorage.getItem("userData"));
    if (stored && stored.token && new Date(stored.expiration) > new Date()) {
      return {
        token: stored.token,
        userId: stored.userId,
        role: stored.role,
        name: stored.name,
        expirationDate: new Date(stored.expiration),
      };
    }
  } catch {
    // ignore malformed storage
  }
  return {
    token: null,
    userId: null,
    role: null,
    name: null,
    expirationDate: null,
  };
}

export const useAuth = () => {
  const [initialAuth] = useState(getStoredAuth);
  const [token, setToken] = useState(initialAuth.token);
  const [tokenExpirationDate, setTokenExpirationDate] = useState(
    initialAuth.expirationDate
  );
  const [userId, setUserId] = useState(initialAuth.userId);
  const [role, setRole] = useState(initialAuth.role);
  const [name, setName] = useState(initialAuth.name);

  const login = useCallback(
    (uid, userToken, userRole, userName, expirationDate) => {
      setToken(userToken);
      setUserId(uid);
      setRole(userRole);
      setName(userName);

      const expiration =
        expirationDate || new Date(new Date().getTime() + 1000 * 60 * 60);
      setTokenExpirationDate(expiration);

      localStorage.setItem(
        "userData",
        JSON.stringify({
          userId: uid,
          token: userToken,
          role: userRole,
          name: userName,
          expiration: expiration.toISOString(),
        })
      );
    },
    []
  );

  const logout = useCallback(() => {
    setToken(null);
    setTokenExpirationDate(null);
    setUserId(null);
    setRole(null);
    setName(null);
    localStorage.removeItem("userData");
  }, []);

  useEffect(() => {
    if (token && tokenExpirationDate) {
      const remaining = tokenExpirationDate.getTime() - new Date().getTime();
      logoutTimer = setTimeout(logout, remaining);
    } else {
      clearTimeout(logoutTimer);
    }
    return () => clearTimeout(logoutTimer);
  }, [token, logout, tokenExpirationDate]);

  return { token, userId, role, name, login, logout };
};