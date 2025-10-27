import React from "react";
// import "../styles/Visualizar.css"

function Visualizar({teacher, id}){

    return(
    <ul>
      {teacher
        .filter((t) => t.id === id)
        .map((t) => (
          <li key={t.id}>
            <div>
                <h3>Dados pessoais</h3>
                <p>Nome: {t.name}</p> 
                <p>Cpf: {t.cpf}</p> 
                <p>Matrícula: {t.license}</p>
                <p>Área de atuação: {t.formation}</p>
            </div>
            <div>
                <h3>Contato</h3>
                <p>Email: {t.email}</p>
                <p>Telefone: {t.phone}</p>
            </div>
            <div>
                <h3>Endereço</h3>
                <p>Endereço: {t.street}</p> 
                <p>Número da casa: {t.number}</p> 
                <p>Cidade: {t.city}</p>
                <p>CEP: {t.cep}</p> 
                <p>UF: {t.uf}</p> 
            </div>
          </li>
        ))}
    </ul>
    )
}
export default Visualizar;