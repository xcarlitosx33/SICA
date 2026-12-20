
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import { useAuthContext } from "./context/AuthContext";

// Autenticación
import Login from "./pages/Auth/Login/Login.jsx";
import RecuperarClave from "./pages/Auth/RecuperarClave/RecuperarClave.jsx";
import CambiarClave from "./pages/Auth/CambiarClave/CambiarClave.jsx";
import EnlaceEnviado from "./pages/Auth/EnlaceEnviado/EnlaceEnviado.jsx";

// Dashboards
import CoordinacionAcademica from "./pages/Dashboard/Roles/CoordinacionAcademica/CoordinacionAcademica";
import HistorialResoluciones from "./pages/Dashboard/Roles/CoordinacionAcademica/HistorialResoluciones/HistorialResoluciones";
import ResolucionDetalle from "./pages/Dashboard/Roles/CoordinacionAcademica/HistorialResoluciones/ResolucionDetalle/ResolucionDetalle";
import Home from "./pages/Dashboard/Roles/Instructor/home.jsx";
import AdminEdificio from "./pages/Dashboard/Roles/AdminEdificio/AdminEdificio.jsx";
import DirectorCentro from "./pages/Dashboard/Roles/DirectorCentro/DirectorCentro.jsx";

// Módulos
import GestionRoles from "./pages/GestionRoles/GestionRoles";
import Ambientes from "./pages/Ambientes/Ambientes.jsx";
import AmbienteDetalle from "./pages/Ambientes/AmbienteDetalle/AmbienteDetalle.jsx";
import Programacion from "./pages/Programacion/Programacion";
import Novedades from "./pages/Novedades/Novedades.jsx";
import DetalleNovedad from "./pages/Novedades/DetalleNovedad/DetalleNovedad.jsx";
import Movimientos from "./pages/Movimientos/Movimientos.jsx";
import MovimientoDetalle from "./pages/Movimientos/MovimientoDetalle/MovimientoDetalle.jsx";
import Inventario from "./pages/Inventario/Inventario.jsx";
import InventarioDetalle from "./pages/Inventario/InventarioDetalle/InventarioDetalle.jsx";
import Nuevaprogramacion from "./pages/Dashboard/Roles/CoordinacionAcademica/Nuevaprogramacion/Nuevaprogramacion.jsx";
import AgregarMovimientoPage from "./pages/Movimientos/AgregarMovimiento/AgregarMovimientoPage";
import AgregarNovedadPage from "./pages/AgregarNovedad/AgregarNovedadPage";


const ROLES = {
    COORDINACION: "COORDINACIÓN ACADÉMICA",
    INSTRUCTOR: "INSTRUCTOR",
    DIRECTOR: "DIRECTOR DE CENTRO",
    ADMIN_EDIFICIO: "ADMIN EDIFICIO",
};

const ACCESO = {
    coordinacion: [ROLES.COORDINACION],
    instructor: [ROLES.INSTRUCTOR],
    director: [ROLES.DIRECTOR],
    adminEdificio: [ROLES.ADMIN_EDIFICIO],

    ambientes: [
        ROLES.COORDINACION,
        ROLES.INSTRUCTOR,
        ROLES.DIRECTOR,
    ],

    inventario: [
        ROLES.COORDINACION,
        ROLES.INSTRUCTOR,
        ROLES.DIRECTOR,
    ],

    novedades: [
        ROLES.COORDINACION,
        ROLES.INSTRUCTOR,
        ROLES.DIRECTOR,
        ROLES.ADMIN_EDIFICIO,
    ],

    movimientos: [
        ROLES.COORDINACION,
        ROLES.INSTRUCTOR,
    ],

    programacion: [
        ROLES.COORDINACION,
        ROLES.INSTRUCTOR,
    ],
};

function Protegida({ roles, children }) {
    return (
        <ProtectedRoute allowedRoles={roles}>
            {children}
        </ProtectedRoute>
    );
}


function LoginRoute() {
    const { usuario, isAuthenticated } = useAuthContext();


    const rutasPorRol = {
        "COORDINACIÓN ACADÉMICA": "/dashboard/coordinacion-academica",
        "INSTRUCTOR": "/dashboard/instructor",
        "DIRECTOR DE CENTRO": "/dashboard/director-centro",
        "ADMIN EDIFICIO": "/dashboard/admin-edificio",
    };
    

    if (isAuthenticated) {
        const rutaDestino = rutasPorRol[usuario?.rol];

        if (rutaDestino) {
            return <Navigate to={rutaDestino} replace />;
        }
    }

    return <Login />;
}


function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>

                    {/* Autenticación */}
                    <Route path="/" element={<LoginRoute />} />
                    <Route path="/recuperar-clave" element={<RecuperarClave />} />
                    <Route path="/cambiar-clave" element={<CambiarClave />} />
                    <Route path="/confirmacion" element={<EnlaceEnviado />} />

                    {/* Dashboards */}
                    <Route
                        path="/dashboard/instructor"
                        element={<Protegida roles={ACCESO.instructor}><Home /></Protegida>}
                    />

                    <Route
                        path="/dashboard/admin-edificio"
                        element={<Protegida roles={ACCESO.adminEdificio}><AdminEdificio /></Protegida>}
                    />

                    <Route
                        path="/dashboard/coordinacion-academica"
                        element={<Protegida roles={ACCESO.coordinacion}><CoordinacionAcademica /></Protegida>}
                    />

                    <Route
                        path="/dashboard/director-centro"
                        element={<Protegida roles={ACCESO.director}><DirectorCentro /></Protegida>}
                    />

                    {/* Historial de resoluciones */}
                    <Route
                        path="/dashboard/coordinacion-academica/historial-resoluciones"
                        element={<Protegida roles={ACCESO.coordinacion}><HistorialResoluciones /></Protegida>}
                    />

                    <Route
                        path="/dashboard/coordinacion-academica/historial-resoluciones/detalle/:id"
                        element={<Protegida roles={ACCESO.coordinacion}><ResolucionDetalle /></Protegida>}
                    />

                    {/* Gestión de roles */}
                    <Route
                        path="/gestion-roles"
                        element={<Protegida roles={ACCESO.coordinacion}><GestionRoles /></Protegida>}
                    />

                    {/* Rutas de compatibilidad */}
                    <Route
                        path="/instructor"
                        element={<Protegida roles={ACCESO.instructor}><Navigate to="/dashboard/instructor" replace /></Protegida>}
                    />

                    <Route
                        path="/instructor/inicio"
                        element={<Protegida roles={ACCESO.instructor}><Navigate to="/dashboard/instructor" replace /></Protegida>}
                    />

                    <Route
                        path="/admin-edificio"
                        element={<Protegida roles={ACCESO.adminEdificio}><AdminEdificio /></Protegida>}
                    />

                    <Route
                        path="/coordinacion-academica"
                        element={<Protegida roles={ACCESO.coordinacion}><CoordinacionAcademica /></Protegida>}
                    />

                    <Route
                        path="/director-centro"
                        element={<Protegida roles={ACCESO.director}><DirectorCentro /></Protegida>}
                    />

                    {/* Ambientes */}
                    <Route
                        path="/ambientes"
                        element={<Protegida roles={ACCESO.ambientes}><Ambientes /></Protegida>}
                    />

                    <Route
                        path="/ambientes/Detalle/:id"
                        element={<Protegida roles={ACCESO.ambientes}><AmbienteDetalle /></Protegida>}
                    />

                    {/* Programación */}
                    <Route
                        path="/programacion"
                        element={<Protegida roles={ACCESO.programacion}><Programacion /></Protegida>}
                    />

                    <Route
                        path="/coordinacion/programacion/nueva"
                        element={<Protegida roles={ACCESO.coordinacion}><Nuevaprogramacion /></Protegida>}
                    />

                    {/* Movimientos */}
                    <Route
                        path="/movimientos"
                        element={<Protegida roles={ACCESO.movimientos}><Movimientos /></Protegida>}
                    />

                    <Route
                        path="/movimientos/agregar"
                        element={<Protegida roles={ACCESO.movimientos}><AgregarMovimientoPage /></Protegida>}
                    />

                    <Route
                        path="/movimientos/Detalle/:id"
                        element={<Protegida roles={ACCESO.movimientos}><MovimientoDetalle /></Protegida>}
                    />

                    {/* Novedades */}
                    <Route
                        path="/novedades"
                        element={<Protegida roles={ACCESO.novedades}><Novedades /></Protegida>}
                    />

                    <Route
                        path="/novedades/detalle/:id"
                        element={<Protegida roles={ACCESO.novedades}><DetalleNovedad /></Protegida>}
                    />

                    <Route
                        path="/novedades/agregar"
                        element={<Protegida roles={ACCESO.novedades}><AgregarNovedadPage /></Protegida>}
                    />

                    {/* Inventario */}
                    <Route
                        path="/inventario"
                        element={<Protegida roles={ACCESO.inventario}><Inventario /></Protegida>}
                    />

                    <Route
                        path="/inventario/detalle/:id"
                        element={<Protegida roles={ACCESO.inventario}><InventarioDetalle /></Protegida>}
                    />

                    {/* Ruta no encontrada */}
                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />

                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
