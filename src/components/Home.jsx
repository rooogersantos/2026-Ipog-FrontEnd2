import { Link } from "react-router-dom";

export function Home() {
    return (
        <div>
            <h2>Sistema de Contatos</h2>
            <p>
                <Link to="cadastro">Cadastro</Link>
            </p>
            <p>
                <Link to="consulta">Consulta</Link>
            </p>
        </div>
    )
}