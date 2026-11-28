import { useNavigate } from "react-router-dom";
import Sidebar from "../../../../components/Sidebar/Sidebar";
import PageHeader from "../../../../components/PageHeader/PageHeader";
import Button from "../../../../components/Button/Button";
import "../../../../styles/role-dashboard.css";

const agenda = [
    {
        hora: "07:00 - 10:00",
        ficha: "2791834",
        modulo: "Programación Web",
        ambiente: "Ambiente 204",
        estado: "En curso",
        descripcion: "Arquitecturas Backend y Frameworks REST.",
    },
    {
        hora: "10:30 - 13:00",
        ficha: "2843920",
        modulo: "Bases de Datos",
        ambiente: "Lab IoT 102",
        estado: "Próximo",
        descripcion: "Práctica de integración con PostgreSQL.",
    },
    {
        hora: "14:00 - 17:00",
        ficha: "2791834",
        modulo: "Tutoría técnica",
        ambiente: "Aula Magistral 4",
        estado: "Programado",
        descripcion: "Revisión de proyectos formativos.",
    },
];

const ambientes = [
    {
        numero: "204",
        nombre: "Software y Sistemas",
        capacidad: "30 aprendices",
        estado: "En uso normal",
    },
    {
        numero: "102",
        nombre: "Laboratorio IoT",
        capacidad: "25 aprendices",
        estado: "Disponible próximo bloque",
    },
    {
        numero: "M4",
        nombre: "Aula Magistral 4",
        capacidad: "60 aprendices",
        estado: "Libre",
    },
];

function Home() {
    const navigate = useNavigate();

    return (
        <div className="role-dashboard-layout">
            <Sidebar />

            <main className="role-dashboard-main">
                <div className="role-dashboard-content">

                    <PageHeader
                        eyebrow="PANEL DEL INSTRUCTOR"
                        title="Mi espacio de trabajo"
                        description="Consulta tus ambientes asignados, agenda académica y novedades."
                        icon={
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
                            </svg>
                        }
                    />

                    <div className="role-dashboard-welcome">
                        <h2>Resumen de tu actividad</h2>
                        <p>Información de demostración para tu jornada académica.</p>
                    </div>

                    <section className="role-dashboard-stats">
                        <article className="role-stat-card" onClick={() => navigate("/ambientes")}>
                            <span>Ambientes asignados</span>
                            <strong>3</strong>
                            <small>Espacios de esta semana</small>
                        </article>

                        <article className="role-stat-card danger" onClick={() => navigate("/novedades")}>
                            <span>Novedades activas</span>
                            <strong>1</strong>
                            <small>Requiere seguimiento</small>
                        </article>

                        <article className="role-stat-card info" onClick={() => navigate("/inventario")}>
                            <span>Inventario</span>
                            <strong className="role-stat-card-action">↗</strong>
                            <small>Equipos y elementos</small>
                        </article>

                        <article className="role-stat-card warning" onClick={() => navigate("/movimientos")}>
                            <span>Movimientos</span>
                            <strong className="role-stat-card-action">↗</strong>
                            <small>Registro de movimientos</small>
                        </article>
                    </section>

                    <div className="role-dashboard-grid">
                        <section className="role-panel">
                            <div className="role-panel-header">
                                <div>
                                    <h2>Mis ambientes asignados</h2>
                                    <p>Consulta el estado de los espacios bajo tu responsabilidad.</p>
                                </div>
                                <Button
                                    type="button"
                                    variant="primary"
                                    onClick={() => navigate("/ambientes")}
                                >
                                    Ver ambientes
                                </Button>
                            </div>

                            <div className="role-list">
                                {ambientes.map((ambiente) => (
                                    <article className="role-list-item" key={ambiente.numero}>
                                        <div>
                                            <h3>{ambiente.nombre} · {ambiente.numero}</h3>
                                            <p>{ambiente.capacidad} · Revisión y seguimiento de espacio.</p>
                                        </div>
                                        <span className="role-status">{ambiente.estado}</span>
                                    </article>
                                ))}
                            </div>


                        </section>

                        <section className="role-panel">
                            <div className="role-panel-header">
                                <div>
                                    <h2>Mi agenda de hoy</h2>
                                    <p>Bloques académicos programados.</p>
                                </div>
                            </div>

                            <div className="role-list">
                                {agenda.map((item) => (
                                    <article className="role-list-item" key={item.hora}>
                                        <div>
                                            <h3>{item.hora} · {item.modulo}</h3>
                                            <p>{item.ficha} · {item.ambiente}</p>
                                            <p>{item.descripcion}</p>
                                        </div>
                                        <span className={`role-status ${item.estado === "En curso" ? "" : "pending"}`}>
                                            {item.estado}
                                        </span>
                                    </article>
                                ))}
                            </div>
                        </section>
                    </div>


                </div>
            </main>
        </div>
    );
}

export default Home;
