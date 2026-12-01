import { useNavigate } from "react-router-dom";
import "./AmbienteCaracteristicas.css";

import Button from "../../../../components/Button/Button";

function AmbienteCaracteristicas({ ambiente }) {
    const navigate = useNavigate();

    const caracteristicas = [
        {
            nombre: "Capacidad del ambiente",
            valor: `${ambiente.capacidad} personas`,
        },
        {
            nombre: "Tipo de ambiente",
            valor: ambiente.tipo_ambiente || "No especificado",
        },
        {
            nombre: "Sede",
            valor: ambiente.nombre_sede || "No especificada",
        },
    ];

    return (
        <section className="ambiente-caracteristicas">
            <div className="ambiente-section-header">
                <h3>Características del ambiente</h3>
            </div>

            <div className="ambiente-caracteristicas-card">
                {caracteristicas.map((caracteristica) => (
                    <div
                        className="ambiente-caracteristica-item"
                        key={caracteristica.nombre}
                    >
                        <div className="ambiente-caracteristica-content">
                            <span>{caracteristica.nombre}</span>

                            <strong>{caracteristica.valor}</strong>
                        </div>
                    </div>
                ))}

                <Button
                    type="button"
                    variant="primary"
                    className="ambiente-inventario-button"
                    onClick={() =>
                        navigate(`/inventario?ambiente=${ambiente.id}`)
                    }
                >
                    Ver inventario →
                </Button>
            </div>
        </section>
    );
}

export default AmbienteCaracteristicas;