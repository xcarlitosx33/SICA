import "./CoordinacionAcademica.css";
import "../../../../styles/role-dashboard.css";

import Sidebar from "../../../../components/Sidebar/Sidebar";
import PageHeader from "../../../../components/PageHeader/PageHeader";
import Button from "../../../../components/Button/Button";
import { useNavigate } from "react-router-dom";

function CoordinacionAcademica() {
    const navigate = useNavigate();

    return (
        <div className="role-dashboard-layout">
            <Sidebar />

            <main className="role-dashboard-main">
                <div className="role-dashboard-content">

                    <PageHeader
                        eyebrow="PANEL DE COORDINACIÓN"
                        title="Coordinación académica"
                        description="Consulta y gestiona la programación de los ambientes de formación del centro."
                        icon={
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect x="3" y="4" width="18" height="17" rx="2" />
                                <path d="M16 2v4M8 2v4M3 10h18" />
                                <path d="m9 15 2 2 4-4" />
                            </svg>
                        }
                    />

                    <section className="coordinacion-welcome">
                        <div className="coordinacion-welcome-content">
                            <span className="coordinacion-welcome-label">
                                GESTIÓN ACADÉMICA
                            </span>

                            <h2>Organiza la programación formativa</h2>

                            <p>
                                Accede al calendario de programación para consultar
                                las sesiones asignadas por ficha, instructor,
                                ambiente y jornada.
                            </p>

                            <Button
                                variant="primary"
                                onClick={() => navigate("/programacion")}
                            >
                                Consultar programación
                                <span>→</span>
                            </Button>
                        </div>

                        <div className="coordinacion-welcome-icon">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect x="4" y="3" width="16" height="18" rx="2" />
                                <path d="M9 3v3M15 3v3M4 8h16" />
                                <path d="M8 12h8M8 16h5" />
                            </svg>
                        </div>
                    </section>

                    <section className="coordinacion-access-section">
                        <div className="coordinacion-section-heading">
                            <div>
                                <h2>Accesos directos</h2>
                                <p>Accede a las herramientas de coordinación académica.</p>
                            </div>
                        </div>

                        <div className="coordinacion-access-grid">

                            <button
                                className="coordinacion-access-card"
                                onClick={() => navigate("/programacion")}
                            >
                                <div className="coordinacion-card-icon coordinacion-icon-calendar">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <rect x="3" y="4" width="18" height="17" rx="2" />
                                        <path d="M16 2v4M8 2v4M3 10h18M8 14h3M8 17h6" />
                                    </svg>
                                </div>

                                <div className="coordinacion-card-content">
                                    <h3>Programación de ambientes</h3>
                                    <p>
                                        Consulta el calendario, las jornadas y las
                                        sesiones de formación.
                                    </p>
                                </div>

                                <span className="coordinacion-card-arrow">→</span>
                            </button>

                            <button
                                className="coordinacion-access-card"
                                onClick={() => navigate("/coordinacion/programacion/nueva")}
                            >
                                <div className="coordinacion-card-icon coordinacion-icon-upload">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M12 16V4" />
                                        <path d="m7 9 5-5 5 5" />
                                        <path d="M4 16v4h16v-4" />
                                    </svg>
                                </div>

                                <div className="coordinacion-card-content">
                                    <h3>Nueva programación</h3>
                                    <p>
                                        Accede al formulario para seleccionar el
                                        periodo y cargar el archivo de programación.
                                    </p>

                                    <span className="coordinacion-development-badge">
                                        Procesamiento en desarrollo
                                    </span>
                                </div>

                                <span className="coordinacion-card-arrow">→</span>
                            </button>

                        </div>
                    </section>



                </div>
            </main>
        </div>
    );
}

export default CoordinacionAcademica;
