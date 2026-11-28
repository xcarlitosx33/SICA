import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Movimientos.css";

import Sidebar from "../../components/Sidebar/Sidebar";
import PageHeader from "../../components/PageHeader/PageHeader";
import Button from "../../components/Button/Button";

import MovimientoSummary from "../../components/movimientos/MovimientoSummary/MovimientoSummary";
import MovimientoFilters from "../../components/movimientos/MovimientoFilters/MovimientoFilters";
import MovimientoTable from "../../components/movimientos/MovimientoTable/MovimientoTable";

import { movimientos } from "../../data/movimientos";

const FILTROS_INICIALES = {
    busqueda: "",
    tipo: "",
    estado: "",
    origen: "",
    destino: "",
    fecha: "",
};

const MESES = {
    Jan: 0,
    Feb: 1,
    Mar: 2,
    Apr: 3,
    May: 4,
    Jun: 5,
    Jul: 6,
    Aug: 7,
    Sep: 8,
    Oct: 9,
    Nov: 10,
    Dec: 11,
};

function convertirFecha(fechaTexto) {
    if (!fechaTexto) return null;

    const partes = fechaTexto.split(" ");

    if (partes.length !== 3) return null;

    const dia = Number(partes[0]);
    const mes = MESES[partes[1]];
    const año = Number(partes[2]);

    if (mes === undefined || !dia || !año) return null;

    return new Date(año, mes, dia);
}

function normalizarTexto(texto) {
    return String(texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function Movimientos() {
    const navigate = useNavigate();

    const [filters, setFilters] = useState(FILTROS_INICIALES);

    function handleFilterChange(nombre, valor) {
        setFilters((prev) => ({
            ...prev,
            [nombre]: valor,
        }));
    }

    function clearFilters() {
        setFilters(FILTROS_INICIALES);
    }

    const tipos = useMemo(
        () => [...new Set(movimientos.map((movimiento) => movimiento.tipo))].sort(),
        []
    );

    const origenes = useMemo(
        () =>
            [...new Set(movimientos.map((movimiento) => movimiento.origen.nombre))]
                .sort(),
        []
    );

    const destinos = useMemo(
        () =>
            [...new Set(movimientos.map((movimiento) => movimiento.destino.nombre))]
                .sort(),
        []
    );

    const movimientosFiltrados = useMemo(() => {
        return movimientos.filter((movimiento) => {
            const busqueda = normalizarTexto(filters.busqueda);

            const contenidoBusqueda = [
                movimiento.id,
                movimiento.tipo,
                movimiento.descripcion,
                movimiento.estado,
                movimiento.elemento.nombre,
                movimiento.elemento.serial,
                movimiento.elemento.categoria,
                movimiento.elemento.marca,
                movimiento.elemento.modelo,
                movimiento.origen.nombre,
                movimiento.origen.ubicacion,
                movimiento.destino.nombre,
                movimiento.destino.ubicacion,
                movimiento.responsable.nombre,
                movimiento.responsable.cargo,
                movimiento.observaciones,
            ]
                .map(normalizarTexto)
                .join(" ");

            if (busqueda && !contenidoBusqueda.includes(busqueda)) {
                return false;
            }

            if (filters.tipo && movimiento.tipo !== filters.tipo) {
                return false;
            }

            if (filters.estado && movimiento.estado !== filters.estado) {
                return false;
            }

            if (filters.origen && movimiento.origen.nombre !== filters.origen) {
                return false;
            }

            if (filters.destino && movimiento.destino.nombre !== filters.destino) {
                return false;
            }

            if (filters.fecha) {
                const fechaMovimiento = convertirFecha(movimiento.fecha);

                if (!fechaMovimiento) return false;

                const hoy = new Date();
                hoy.setHours(0, 0, 0, 0);

                const fechaLimite = new Date(hoy);
                fechaLimite.setDate(
                    hoy.getDate() - Number(filters.fecha)
                );

                if (filters.fecha === "hoy") {
                    if (fechaMovimiento.getTime() !== hoy.getTime()) {
                        return false;
                    }
                } else if (fechaMovimiento < fechaLimite || fechaMovimiento > hoy) {
                    return false;
                }
            }

            return true;
        });
    }, [filters]);

    const estadisticas = useMemo(() => {
        return {
            total: movimientos.length,
            traslados: movimientos.filter((movimiento) =>
                normalizarTexto(movimiento.tipo).includes("traslado")
            ).length,
            asignaciones: movimientos.filter((movimiento) =>
                normalizarTexto(movimiento.tipo).includes("asignacion")
            ).length,
            pendientes: movimientos.filter((movimiento) =>
                ["Pendiente", "En proceso"].includes(movimiento.estado)
            ).length,
        };
    }, []);

    return (
        <div className="movimientos-layout">
            <Sidebar />

            <main className="movimientos-main">
                <div className="movimientos-content">
                    <PageHeader
                        eyebrow="CONTROL DE RECURSOS"
                        title="Movimientos"
                        description="Consulta y supervisa los movimientos realizados sobre los elementos y ambientes del centro."
                        icon={
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M7 7h14l-4-4" />
                                <path d="M17 17H3l4 4" />
                            </svg>
                        }
                    />

                    <MovimientoSummary estadisticas={estadisticas} />

                    <MovimientoFilters
                        filters={filters}
                        onFilterChange={handleFilterChange}
                        onClearFilters={clearFilters}
                        tipos={tipos}
                        origenes={origenes}
                        destinos={destinos}
                        resultCount={movimientosFiltrados.length}
                        totalCount={movimientos.length}
                    />

                    <div className="movimientos-actions">
                        <Button
                            variant="primary"
                            onClick={() => navigate("/movimientos/agregar")}
                        >
                            <span>+</span>
                            Agregar movimiento
                        </Button>
                    </div>

                    <MovimientoTable movimientos={movimientosFiltrados} />
                </div>
            </main>
        </div>
    );
}

export default Movimientos;
