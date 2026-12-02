import StatCard from "../../StatCard/StatCard";
import StatCardGrid from "../../StatCard/StatCardGrid";
import "./AmbienteSummary.css";

function AmbienteSummary({ ambientes = [] }) {
    const totalAmbientes = ambientes.length;

    const ambientesActivos = ambientes.filter(
        (ambiente) => ambiente.estado === true
    ).length;

    const ambientesInactivos = ambientes.filter(
        (ambiente) => ambiente.estado === false
    ).length;

    const SUMMARY_ITEMS = [
        {
            id: 1,
            title: "Total de ambientes",
            value: totalAmbientes,
            description: "Ambientes registrados",
            status: "neutral",
        },
        {
            id: 2,
            title: "Ambientes activos",
            value: ambientesActivos,
            description: "Ambientes habilitados",
            status: "positive",
        },
        {
            id: 3,
            title: "Ambientes inactivos",
            value: ambientesInactivos,
            description: "Ambientes deshabilitados",
            status: "warning",
        },
    ];

    return (
        <div className="ambiente-summary">
            <StatCardGrid minCardWidth={240}>
                {SUMMARY_ITEMS.map((item) => (
                    <StatCard
                        key={item.id}
                        title={item.title}
                        value={item.value}
                        description={item.description}
                        status={item.status}
                    />
                ))}
            </StatCardGrid>
        </div>
    );
}

export default AmbienteSummary;