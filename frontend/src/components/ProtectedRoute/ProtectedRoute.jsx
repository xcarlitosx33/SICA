import { Navigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";

const RUTAS_POR_ROL = {
    "COORDINACIÓN ACADÉMICA": "/dashboard/coordinacion-academica",
    "INSTRUCTOR": "/dashboard/instructor",
    "DIRECTOR DE CENTRO": "/dashboard/director-centro",
    "ADMIN EDIFICIO": "/dashboard/admin-edificio",
};

function ProtectedRoute({ children, allowedRoles = [] }) {
    const { usuario, isAuthenticated } = useAuthContext();

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    const rolUsuario = usuario?.rol?.trim().toUpperCase();
    const rutaPropia = RUTAS_POR_ROL[rolUsuario];

    if (!rutaPropia) {
        return <Navigate to="/" replace />;
    }

    if (
        allowedRoles.length > 0 &&
        !allowedRoles.some(
            (rol) => rol.trim().toUpperCase() === rolUsuario
        )
    ) {
        return <Navigate to={rutaPropia} replace />;
    }

    return children;
}

export default ProtectedRoute;