import "./AmbienteInformacion.css";

function AmbienteInformacion({ ambiente }) {
    const estadoTexto = ambiente.estado ? "Activo" : "Inactivo";

    const estadoClase = ambiente.estado ? "disponible" : "mantenimiento";

    return (
        <section className="ambiente-informacion">
            <div className="ambiente-section-header">
                <h3>Información general</h3>
            </div>

            <div className="ambiente-informacion-card">
                <div className="ambiente-info-item">
                    <span>Número</span>
                    <strong>{ambiente.numero_ambiente}</strong>
                </div>

                <div className="ambiente-info-item">
                    <span>Piso</span>
                    <strong>—</strong>
                </div>

                <div className="ambiente-info-item">
                    <span>Sede</span>
                    <strong>{ambiente.nombre_sede || "—"}</strong>
                </div>

                <div className="ambiente-info-item">
                    <span>Capacidad</span>
                    <strong>{ambiente.capacidad} personas</strong>
                </div>

                <div className="ambiente-info-item">
                    <span>Tipo</span>
                    <strong>{ambiente.tipo_ambiente || "—"}</strong>
                </div>

                <div className="ambiente-info-item">
                    <span>Estado</span>

                    <strong className={`ambiente-info-status ${estadoClase}`}>
                        <span
                            className="ambiente-info-status-dot"
                            aria-hidden="true"
                        ></span>

                        {estadoTexto}
                    </strong>
                </div>
            </div>
        </section>
    );
}

export default AmbienteInformacion;