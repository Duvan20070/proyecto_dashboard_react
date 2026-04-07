import heroImg from "../assets/img/ae87c4e2-9d9d-4e2e-ba68-48830bc5a1a4.jpg";
export default function Herocomponent() {

    return (
        <>
            <section className="hero">

                <article className="hero-text">

                    <canvas id="waveCanvas"></canvas>

                    <h1>
                        Transforma tu
                        <span className="gold"> rendimiento </span>
                        en el voleibol con
                        <span className="blue"> IA</span>
                    </h1>

                    <p>
                        Detecta errores técnicos, analiza el movimiento de cada jugador
                        y optimiza el rendimiento deportivo con nuestra plataforma de
                        análisis biomecánico avanzado.
                    </p>

                    <article className="hero-actions">
                        <a className="btn-primary">Crear Cuenta Gratis →</a>
                    </article>

                </article>

                <article className="img-frame img-center">
                    <img src={heroImg} className="img-pro" />
                </article>

            </section>
        </>
    )
}
