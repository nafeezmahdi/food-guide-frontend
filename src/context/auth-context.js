import { createContext } from "react";

export const AuthContext = createContext({
    isLoggedIn: false,
    userId: null,
    role: null,
    name: null,
    token: null,
    login: () => {},
    logout: () => {},
});