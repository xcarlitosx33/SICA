import { useNavigate } from "react-router-dom";
import "./AmbienteDetalleHeader.css";

function AmbienteDetalleHeader({ ambiente }) {
    const navigate = useNavigate();

    const estadoTexto = ambiente.estado ? "Activo" : "Inactivo";

    const estadoClase = ambiente.estado ? "disponible" : "mantenimiento";

    return (
        <section className="ambiente-detalle-header">
            <button
                type="button"
                className="ambiente-detalle-back"
                onClick={() => navigate("/ambientes")}
            >
                ← Volver a ambientes
            </button>

            <div className="ambiente-detalle-identity">
                <div className="ambiente-detalle-title">
                    <span>Ambiente {ambiente.numero_ambiente}</span>

                    <h2>{ambiente.tipo_ambiente}</h2>
                </div>

                <div className="ambiente-detalle-status">
                    <span>Estado</span>

                    <strong className={estadoClase}>
                        <span
                            className="status-dot"
                            aria-hidden="true"
                        ></span>

                        {estadoTexto}
                    </strong>
                </div>
            </div>
        </section>
    );
}

export default AmbienteDetalleHeader;