import { useContext } from "react";
import { AuthContext } from "./AuthContext";
// import correctly

export function useAuth() {
    return useContext(AuthContext);
}
