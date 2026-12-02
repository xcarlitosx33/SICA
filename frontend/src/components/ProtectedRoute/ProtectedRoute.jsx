
import { Navigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";

const RUTAS_POR_ROL = {
    "Coordinación Académica": "/dashboard/coordinacion-academica",
    "Instructor": "/dashboard/instructor",
    "Director de centro": "/dashboard/director-centro",
    "Admin edificio": "/dashboard/admin-edificio",
};

function ProtectedRoute({ children, allowedRoles = [] }) {
    const { usuario, isAuthenticated } = useAuthContext();

    // Si no existe una sesión, regresar al login.
    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    const rutaPropia = RUTAS_POR_ROL[usuario.rol];

    // Si el usuario no tiene un rol reconocido.
    if (!rutaPropia) {
        return <Navigate to="/" replace />;
    }

    // Si la ruta exige roles específicos, comprobar autorización.
    if (
        allowedRoles.length > 0 &&
        !allowedRoles.includes(usuario.rol)
    ) {
        return <Navigate to={rutaPropia} replace />;
    }

    return children;
}

export default ProtectedRoute;
