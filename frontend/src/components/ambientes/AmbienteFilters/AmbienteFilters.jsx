import Button from "../../Button/Button";
import "./AmbienteFilters.css";

function AmbienteFilters({
    busqueda,
    setBusqueda,
    estadoFiltro,
    setEstadoFiltro,
    sedeFiltro,
    setSedeFiltro,
    sedes,
    limpiarFiltros,
}) {
    return (
        <section className="ambiente-filters">
            <div className="filter-group">
                <label htmlFor="buscar-ambiente">
                    Buscar ambiente
                </label>

                <input
                    id="buscar-ambiente"
                    type="text"
                    placeholder="Número del ambiente"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
            </div>

            <div className="filter-group">
                <label htmlFor="estado-ambiente">
                    Estado
                </label>

                <select
                    id="estado-ambiente"
                    value={estadoFiltro}
                    onChange={(e) => setEstadoFiltro(e.target.value)}
                >
                    <option value="">Todos</option>
                    <option value="activo">Activo</option>
                    <option value="inactivo">Inactivo</option>
                </select>
            </div>

            <div className="filter-group">
                <label htmlFor="sede-ambiente">
                    Sede
                </label>

                <select
                    id="sede-ambiente"
                    value={sedeFiltro}
                    onChange={(e) => setSedeFiltro(e.target.value)}
                >
                    <option value="">Todas</option>

                    {sedes.map((sede) => (
                        <option key={sede} value={sede}>
                            {sede}
                        </option>
                    ))}
                </select>
            </div>

            <Button
                type="button"
                variant="primary"
                className="clear-filters-button"
                onClick={limpiarFiltros}
            >
                Limpiar filtros
            </Button>
        </section>
    );
}

export default AmbienteFilters;