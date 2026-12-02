import "./AmbienteDescripcion.css";

function AmbienteDescripcion({ ambiente }) {
    const descripcion =
        ambiente.descripcion ||
        "No hay una descripción registrada para este ambiente.";

    return (
        <section className="ambiente-descripcion">
            <div className="ambiente-descripcion-header">
                <h3>Descripción</h3>
            </div>

            <div className="ambiente-descripcion-card">
                <p>{descripcion}</p>
            </div>
        </section>
    );
}

export default AmbienteDescripcion;