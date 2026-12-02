
import { createContext, useContext, useState,} from "react";

import { guardarSesion, obtenerSesion, limpiarSesion, } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [sesion, setSesion] = useState(() => obtenerSesion());

    const iniciarSesion = (data, recordarSesion = false) => {
        guardarSesion(data, recordarSesion);
        setSesion(obtenerSesion());
    };

    const cerrarSesion = () => {
        limpiarSesion();
        setSesion(null);
    };

    const valor = {
        usuario: sesion?.usuario || null,
        accessToken: sesion?.access || null,
        isAuthenticated: Boolean(sesion?.access && sesion?.usuario),
        iniciarSesion,
        cerrarSesion,
    };

    return (
        <AuthContext.Provider value={valor}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuthContext() {
    const contexto = useContext(AuthContext);

    if (!contexto) {
        throw new Error(
            "useAuthContext debe utilizarse dentro de AuthProvider."
        );
    }

    return contexto;
}
