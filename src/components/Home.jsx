import { Link } from "react-router-dom";
import styles from"./Home.module.css";

export function Home() {
    return (
        <div>
            <h2>Sistema de Contatos</h2>
            <div className={styles.context}></div>
            <p>
                <Link to="cadastro">Cadastro</Link>
            </p>
            <p>
                <Link to="consulta">Consulta</Link>
            </p>
        </div>
    )
}