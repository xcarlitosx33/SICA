import api from "./api";

// Obtener todos los ambientes
export const obtenerAmbientes = async () => {
    const response = await api.get("ambientes/");
    return response.data;
};

// Obtener un ambiente por su ID
export const obtenerAmbiente = async (id) => {
    const response = await api.get(`ambientes/${id}/`);
    return response.data;
};

// Crear un ambiente
export const crearAmbiente = async (datos) => {
    const response = await api.post("ambientes/", datos);
    return response.data;
};

// Actualizar un ambiente
export const actualizarAmbiente = async (id, datos) => {
    const response = await api.patch(`ambientes/${id}/`, datos);
    return response.data;
};