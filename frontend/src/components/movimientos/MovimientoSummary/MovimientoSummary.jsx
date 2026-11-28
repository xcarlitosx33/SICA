import StatCard from "../../StatCard/StatCard";
import StatCardGrid from "../../StatCard/StatCardGrid";
import "./MovimientoSummary.css";

function MovimientoSummary({ estadisticas }) {
    const porcentaje = (valor) =>
        estadisticas.total > 0
            ? `${((valor / estadisticas.total) * 100).toFixed(1)}%`
            : "0%";

    const MOVIMIENTO_ITEMS = [
        {
            id: 1,
            title: "Total de movimientos",
            value: estadisticas.total,
            badge: "Registrados",
            description: "Movimientos registrados en el sistema",
            status: "neutral",
        },
        {
            id: 2,
            title: "Traslados",
            value: estadisticas.traslados,
            detail: porcentaje(estadisticas.traslados),
            description: "Movimientos de traslado",
            status: "info",
        },
        {
            id: 3,
            title: "Asignaciones",
            value: estadisticas.asignaciones,
            detail: porcentaje(estadisticas.asignaciones),
            description: "Asignaciones de elementos",
            status: "positive",
        },
        {
            id: 4,
            title: "Pendientes",
            value: estadisticas.pendientes,
            badge: "Por gestionar",
            description: "Movimientos en proceso o pendientes",
            status: "info",
        },
    ];

    return (
        <section className="movimiento-summary">
            <StatCardGrid minCardWidth={240}>
                {MOVIMIENTO_ITEMS.map((item) => (
                    <StatCard
                        key={item.id}
                        title={item.title}
                        value={item.value}
                        badge={item.badge}
                        detail={item.detail}
                        description={item.description}
                        status={item.status}
                    />
                ))}
            </StatCardGrid>
        </section>
    );
}

export default MovimientoSummary;
