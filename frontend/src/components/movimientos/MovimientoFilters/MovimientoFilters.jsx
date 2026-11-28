import "./MovimientoFilters.css";
import Button from "../../Button/Button";

function MovimientoFilters({
    filters,
    onFilterChange,
    onClearFilters,
    tipos = [],
    origenes = [],
    destinos = [],
    resultCount = 0,
    totalCount = 0,
}) {
    const hayFiltrosActivos = Object.values(filters).some(
        (valor) => valor !== ""
    );

    return (
        <section className="movimiento-filters">
            <div className="movimiento-filter-search">
                <label htmlFor="movimiento-search">
                    Buscar
                </label>

                <input
                    id="movimiento-search"
                    type="text"
                    value={filters.busqueda}
                    onChange={(e) =>
                        onFilterChange("busqueda", e.target.value)
                    }
                    placeholder="Buscar elemento, serial o ambiente"
                />
            </div>

            <div className="movimiento-filter-group">
                <label htmlFor="movimiento-tipo">
                    Tipo
                </label>

                <select
                    id="movimiento-tipo"
                    value={filters.tipo}
                    onChange={(e) =>
                        onFilterChange("tipo", e.target.value)
                    }
                >
                    <option value="">Todos</option>

                    {tipos.map((tipo) => (
                        <option key={tipo} value={tipo}>
                            {tipo}
                        </option>
                    ))}
                </select>
            </div>

            <div className="movimiento-filter-group">
                <label htmlFor="movimiento-estado">
                    Estado
                </label>

                <select
                    id="movimiento-estado"
                    value={filters.estado}
                    onChange={(e) =>
                        onFilterChange("estado", e.target.value)
                    }
                >
                    <option value="">Todos</option>
                    <option value="Completado">Completado</option>
                    <option value="En proceso">En proceso</option>
                    <option value="Pendiente">Pendiente</option>
                    <option value="Baja registrada">Baja registrada</option>
                </select>
            </div>

            <div className="movimiento-filter-group">
                <label htmlFor="movimiento-origen">
                    Origen
                </label>

                <select
                    id="movimiento-origen"
                    value={filters.origen}
                    onChange={(e) =>
                        onFilterChange("origen", e.target.value)
                    }
                >
                    <option value="">Todos</option>

                    {origenes.map((origen) => (
                        <option key={origen} value={origen}>
                            {origen}
                        </option>
                    ))}
                </select>
            </div>

            <div className="movimiento-filter-group">
                <label htmlFor="movimiento-destino">
                    Destino
                </label>

                <select
                    id="movimiento-destino"
                    value={filters.destino}
                    onChange={(e) =>
                        onFilterChange("destino", e.target.value)
                    }
                >
                    <option value="">Todos</option>

                    {destinos.map((destino) => (
                        <option key={destino} value={destino}>
                            {destino}
                        </option>
                    ))}
                </select>
            </div>

            <div className="movimiento-filter-group">
                <label htmlFor="movimiento-fecha">
                    Fecha
                </label>

                <select
                    id="movimiento-fecha"
                    value={filters.fecha}
                    onChange={(e) =>
                        onFilterChange("fecha", e.target.value)
                    }
                >
                    <option value="">Todas</option>
                    <option value="hoy">Hoy</option>
                    <option value="7">Últimos 7 días</option>
                    <option value="30">Últimos 30 días</option>
                </select>
            </div>

            <Button
                type="button"
                variant="primary"
                className="clear-filters-button"
                onClick={onClearFilters}
                disabled={!hayFiltrosActivos}
            >
                Limpiar filtros
            </Button>

            <div className="movimiento-filter-count">
                Mostrando {resultCount} de {totalCount} movimientos
            </div>
        </section>
    );
}

export default MovimientoFilters;
