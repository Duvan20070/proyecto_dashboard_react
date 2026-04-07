
export default function Navbarcomponent() {
    return (
        <>
            <header className="topbar">
                <nav className="navigation">
                    <a className="brand">
                        VoleyPro <span>AI</span>
                    </a>

                    <ul className="menu">
                        <li><a href="#">Inicio</a></li>
                        <li><a href="#">Tecnología</a></li>
                        <li><a href="#">Métricas</a></li>
                        <li><a href="#">Planes</a></li>
                    </ul>

                    <section>
                        <a className="btn-outline">Ver Planes</a>
                        <a className="btn-primary">Comenzar Gratis</a>
                    </section>
                </nav>
            </header>
        </>
    )
}
