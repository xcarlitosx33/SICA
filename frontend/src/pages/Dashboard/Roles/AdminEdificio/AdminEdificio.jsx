import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../../../components/Sidebar/Sidebar";
import PageHeader from "../../../../components/PageHeader/PageHeader";
import Button from "../../../../components/Button/Button";
import { getNovedades, subscribeNovedades } from "../../../../data/novedadesStorage";
import "../../../../styles/role-dashboard.css";

function AdminEdificio() {
    const navigate = useNavigate();

    const [novedades, setNovedades] = useState(getNovedades);

    useEffect(() => {
        return subscribeNovedades(() => {
            setNovedades(getNovedades());
        });
    }, []);

    const pendientes = novedades.filter(
        (novedad) => novedad.estado === "Pendiente"
    );

    const enProceso = novedades.filter(
        (novedad) => novedad.estado === "En proceso"
    );

    const cerradas = novedades.filter(
        (novedad) => novedad.estado === "Cerrada"
    );

    const abrirNovedad = (novedad) => {
        navigate(`/novedades/detalle/${novedad.id}`);
    };

    const renderNovedad = (novedad, textoBoton) => (
        <article className="role-list-item" key={novedad.id}>
            <div>
                <h3>{novedad.elemento || novedad.tipo}</h3>
                <p>
                    {novedad.ambiente} · {novedad.tipo}
                </p>
                <p>{novedad.descripcion}</p>
            </div>

            <div className="admin-edificio-novedad-action">
                <Button onClick={() => abrirNovedad(novedad)}>
                    {textoBoton}
                </Button>
            </div>
        </article>
    );

    return (
        <div className="role-dashboard-layout">
            <Sidebar />

            <main className="role-dashboard-main">
                <div className="role-dashboard-content">
                    <PageHeader
                        title="Administración del edificio"
                        description="Gestiona las novedades, intervenciones y necesidades de mantenimiento de los ambientes."
                        icon={
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
                            </svg>
                        }
                    />

                    <div className="role-dashboard-welcome">
                        <h2>Resumen operativo</h2>
                        <p>Estado general de los espacios y recursos asignados al edificio.</p>
                    </div>

                    <section className="role-dashboard-stats">
                        <article className="role-stat-card warning">
                            <span>Novedades pendientes</span>
                            <strong>{pendientes.length}</strong>
                            <small>Requieren atención</small>
                        </article>

                        <article className="role-stat-card">
                            <span>En proceso</span>
                            <strong>{enProceso.length}</strong>
                            <small>Intervenciones activas</small>
                        </article>

                        <article className="role-stat-card">
                            <span>Novedades cerradas</span>
                            <strong>{cerradas.length}</strong>
                            <small>Intervenciones finalizadas</small>
                        </article>

                        <article className="role-stat-card">
                            <span>Total de novedades</span>
                            <strong>{novedades.length}</strong>
                            <small>Registros disponibles</small>
                        </article>
                    </section>

                    <div className="role-dashboard-grid">
                        <section className="role-panel">
                            <div className="role-panel-header">
                                <div>
                                    <h2>Pendientes de atención</h2>
                                    <p>Novedades que necesitan intervención.</p>
                                </div>
                            </div>

                            <div className="role-list">
                                {pendientes.length > 0 ? (
                                    pendientes.map((novedad) =>
                                        renderNovedad(novedad, "Atender")
                                    )
                                ) : (
                                    <div className="admin-edificio-empty">
                                        No hay novedades pendientes.
                                    </div>
                                )}
                            </div>
                        </section>

                        <section className="role-panel">
                            <div className="role-panel-header">
                                <div>
                                    <h2>Intervenciones en proceso</h2>
                                    <p>Novedades que están siendo atendidas.</p>
                                </div>
                            </div>

                            <div className="role-list">
                                {enProceso.length > 0 ? (
                                    enProceso.map((novedad) =>
                                        renderNovedad(novedad, "Continuar")
                                    )
                                ) : (
                                    <div className="admin-edificio-empty">
                                        No hay intervenciones en proceso.
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>

                    <div className="role-quick-actions">
                        <Button onClick={() => navigate("/novedades")}>
                            Ver todas las novedades
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default AdminEdificio;
