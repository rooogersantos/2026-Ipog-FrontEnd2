import {Contato} from "./Contato";

const contatos = [
    {
        nome: "Joelma Ferreira",
        endereco: "Rua 17, nº 896",
        telefone: "99857787",
    },
    {
        nome: "Diego Fernandes",
        endereco: "Rua das Flores, nº 12",
        telefone: "89545588",
    },
    {
        nome: "Pablo Picasso",
        endereco: "Avenida das Nações, nº 24",
        telefone: "96578541",
    },
    {
        nome: "Roger Patrick dos Santos",
        endereco: "Rua Guilherme Andrea Rebelatto, nº 124",
        telefone: "91429015",
    },
]

export function Consulta() {
    return (
        <div>
            <h2>Lista de Contatos</h2>

            {contatos.map((contato, index) => {
                return (
                    <Contato
                        key={index}
                        nome={contato.nome}
                        endereco={contato.endereco}
                        telefone={contato.telefone}
                    />
                 )
            })}   
        </div>
    )
}