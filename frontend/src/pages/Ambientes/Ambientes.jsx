import { useEffect, useState } from "react";

import "./Ambientes.css";
import Sidebar from "../../components/Sidebar/Sidebar";
import PageHeader from "../../components/PageHeader/PageHeader";
import AmbienteSummary from "../../components/ambientes/AmbienteSummary/AmbienteSummary";
import AmbienteFilters from "../../components/ambientes/AmbienteFilters/AmbienteFilters";
import AmbienteTable from "../../components/ambientes/AmbienteTable/AmbienteTable";

import { obtenerAmbientes } from "../../services/ambienteService";

function Ambientes() {
    const [ambientes, setAmbientes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const [busqueda, setBusqueda] = useState("");
    const [estadoFiltro, setEstadoFiltro] = useState("");
    const [sedeFiltro, setSedeFiltro] = useState("");

    useEffect(() => {
        cargarAmbientes();
    }, []);

    const cargarAmbientes = async () => {
        try {
            setCargando(true);
            setError("");

            const datos = await obtenerAmbientes();

            setAmbientes(Array.isArray(datos) ? datos : datos.results || []);
        } catch (error) {
            console.error("Error al cargar ambientes:", error);
            setError("No fue posible cargar los ambientes.");
        } finally {
            setCargando(false);
        }
    };

    const sedes = [
        ...new Set(
            ambientes
                .map((ambiente) => ambiente.nombre_sede)
                .filter(Boolean)
        ),
    ];

    const ambientesFiltrados = ambientes.filter((ambiente) => {
        const coincideBusqueda = ambiente.numero_ambiente
            .toLowerCase()
            .includes(busqueda.toLowerCase());

        const coincideEstado =
            estadoFiltro === "" ||
            (estadoFiltro === "activo" && ambiente.estado === true) ||
            (estadoFiltro === "inactivo" && ambiente.estado === false);

        const coincideSede =
            sedeFiltro === "" || ambiente.nombre_sede === sedeFiltro;

        return coincideBusqueda && coincideEstado && coincideSede;
    });

    const limpiarFiltros = () => {
        setBusqueda("");
        setEstadoFiltro("");
        setSedeFiltro("");
    };

    return (
        <div className="ambientes-layout">
            <Sidebar />

            <main className="ambientes-main">
                <div className="ambientes-content">
                    <PageHeader
                        eyebrow="GESTIÓN DE AMBIENTES"
                        title="Ambientes de formación"
                        description="Consulta la información y disponibilidad de los ambientes de formación."
                        icon={
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect x="4" y="3" width="16" height="18" rx="2" />
                                <path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3" />
                            </svg>
                        }
                    />

                    {cargando ? (
                        <p>Cargando ambientes...</p>
                    ) : error ? (
                        <p>{error}</p>
                    ) : (
                        <>
                            <AmbienteSummary ambientes={ambientes} />

                            <AmbienteFilters
                                busqueda={busqueda}
                                setBusqueda={setBusqueda}
                                estadoFiltro={estadoFiltro}
                                setEstadoFiltro={setEstadoFiltro}
                                sedeFiltro={sedeFiltro}
                                setSedeFiltro={setSedeFiltro}
                                sedes={sedes}
                                limpiarFiltros={limpiarFiltros}
                            />

                            <AmbienteTable ambientes={ambientesFiltrados} />
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}

export default Ambientes;