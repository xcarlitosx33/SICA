import { useNavigate } from "react-router-dom";
import Button from "../../Button/Button";
import "./AmbienteTable.css";

function AmbienteTable({ ambientes = [] }) {
    const navigate = useNavigate();

    return (
        <section className="ambiente-table-container">
            <div className="ambiente-table-wrapper">
                <table className="ambiente-table">
                    <thead>
                        <tr>
                            <th>Ambiente</th>
                            <th>Tipo</th>
                            <th>Sede</th>
                            <th>Estado</th>
                            <th>Capacidad</th>
                            <th>Acción</th>
                        </tr>
                    </thead>

                    <tbody>
                        {ambientes.length === 0 ? (
                            <tr>
                                <td colSpan="6">
                                    No hay ambientes registrados.
                                </td>
                            </tr>
                        ) : (
                            ambientes.map((ambiente) => (
                                <tr key={ambiente.id}>
                                    <td>{ambiente.numero_ambiente}</td>

                                    <td>{ambiente.tipo_ambiente}</td>

                                    <td>{ambiente.nombre_sede}</td>

                                    <td>
                                        <span
                                            className={`ambiente-status ${
                                                ambiente.estado
                                                    ? "disponible"
                                                    : "mantenimiento"
                                            }`}
                                        >
                                            {ambiente.estado
                                                ? "Activo"
                                                : "Inactivo"}
                                        </span>
                                    </td>

                                    <td>{ambiente.capacidad}</td>

                                    <td>
                                        <Button
                                            type="button"
                                            variant="primary"
                                            className="ambiente-detail-button"
                                            onClick={() =>
                                                navigate(
                                                    `/ambientes/Detalle/${ambiente.id}`
                                                )
                                            }
                                        >
                                            Ver detalle ›
                                        </Button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default AmbienteTable;