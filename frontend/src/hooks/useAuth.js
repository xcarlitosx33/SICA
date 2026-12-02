
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

function useAuth() {
    const navigate = useNavigate();
    const { cerrarSesion } = useAuthContext();

    const logout = useCallback(() => {
        cerrarSesion();
        navigate("/", { replace: true });
    }, [cerrarSesion, navigate]);

    return {
        logout,
    };
}

export default useAuth;
