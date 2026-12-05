import { useContext } from "react";
import AuthContextValue from "./AuthContextValue.js";

export function useAuth() {
  return useContext(AuthContextValue);
}
