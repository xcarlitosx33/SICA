const ACCESS_KEY = "sicaAccess";
const REFRESH_KEY = "sicaRefresh";
const USER_KEY = "sicaUsuario";
const SESSION_KEY = "sicaSesion";

export function guardarSesion(data, recordarSesion = false) {
    const almacenamiento = recordarSesion ? localStorage : sessionStorage;
    const otroAlmacenamiento = recordarSesion ? sessionStorage : localStorage;

    limpiarAlmacenamiento(otroAlmacenamiento);

    almacenamiento.setItem(ACCESS_KEY, data.access);
    almacenamiento.setItem(REFRESH_KEY, data.refresh);
    almacenamiento.setItem(USER_KEY, JSON.stringify(data.usuario));
    almacenamiento.setItem(
        SESSION_KEY,
        recordarSesion ? "recordar" : "temporal"
    );
}

export function obtenerSesion() {
    const almacenamientos = [localStorage, sessionStorage];

    for (const almacenamiento of almacenamientos) {
        const access = almacenamiento.getItem(ACCESS_KEY);
        const refresh = almacenamiento.getItem(REFRESH_KEY);
        const usuario = almacenamiento.getItem(USER_KEY);

        if (!access || !refresh || !usuario) continue;

        try {
            return {
                access,
                refresh,
                usuario: JSON.parse(usuario),
                tipo: almacenamiento.getItem(SESSION_KEY),
            };
        } catch {
            limpiarAlmacenamiento(almacenamiento);
        }
    }

    return null;
}

export function obtenerToken() {
    return obtenerSesion()?.access || null;
}

export function limpiarSesion() {
    limpiarAlmacenamiento(localStorage);
    limpiarAlmacenamiento(sessionStorage);

    // Eliminar configuración del antiguo selector de roles.
    localStorage.removeItem("sicaRolDemo");
    sessionStorage.removeItem("sicaRolDemo");
}
function limpiarAlmacenamiento(almacenamiento) {
    almacenamiento.removeItem(ACCESS_KEY);
    almacenamiento.removeItem(REFRESH_KEY);
    almacenamiento.removeItem(USER_KEY);
    almacenamiento.removeItem(SESSION_KEY);
}
