import React, {useState} from "react";
import {Link} from "react-router-dom";
import "../styles/Lista.css"

import Visualizar from "./Visualizar";

function Lista({teacher, setTeacher}){
    
    const [editingId, setEditingId] = useState("");
    const [professorVisivel, setProfessorVisivel] = useState(null);

    //nome
    const [newName, setNewName] = useState("");
    //cpf
    const [newCpf, setNewCpf] = useState("");
    //matricula
    const [newLicense, setNewLicense] = useState("");
    //formação
    const [newFormation, setNewFormation] = useState("");
    //email
    const [newEmail, setNewEmail] = useState("");
    //telefone
    const [newPhone, setNewPhone] = useState("");
    //logradouro
    const [newStreet, setNewStreet] = useState("");
    //número da casa
    const [newNumber, setNewNumber] = useState("");
    //cidade
    const [newCity, setNewCity] = useState("");
    //cep
    const [newCep, setNewCep] = useState("");
    //uf
    const [newUf, setNewUf] = useState("");

    const handleSave = (id) => {
        setTeacher(
            teacher.map((t) => (
                t.id === id ? 
                {
                    ...t, 
                    name:newName, 
                    cpf:newCpf, 
                    license:newLicense, 
                    formation:newFormation,
                    email:newEmail,
                    phone:newPhone,
                    street:newStreet,
                    number:newNumber,
                    city:newCity,
                    cep:newCep,
                    uf:newUf 
                } 
                : 
                t
            ))
        )
        setEditingId(null);
    }

    const handleEdit = (t) => {
        setEditingId(t.id);
        setNewName(t.name);
        setNewCpf(t.cpf);
        setNewLicense(t.license);
        setNewFormation(t.formation);
        setNewEmail(t.email);
        setNewPhone(t.phone);
        setNewStreet(t.street);
        setNewNumber(t.number);
        setNewCity(t.city);
        setNewCep(t.cep);
        setNewUf(t.uf)
    }

    const handleDelete = (id) => {
        setTeacher(teacher.filter((t) => t.id !== id))
    }

    const maskCpf = (value) => {
        return value
        .replace(/\D/g, '') 
        .replace(/^(\d{3})(\d)/, '$1.$2') 
        .replace(/^(\d{3}\.\d{3})(\d)/, '$1.$2') 
        .replace(/^(\d{3}\.\d{3}\.\d{3})(\d{1,2})/, '$1-$2'); 
    };

    const maskPhone = (value) => {
       return value
       .replace(/[\D]/g, '')
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .replace(/(-\d{4})(\d+?)/, '$1')  
    }

    const maskCep = (value) => {
        return value
        .replace(/\D/g, "")
        .replace(/^(\d{5})(\d{3})+?$/, "$1-$2")
        .replace(/(-\d{3})(\d+?)/, '$1') 
    }


    return(
        <div className="lista-container">
            <h2>Lista de Professores</h2>
            {teacher.length === 0 ? <p>Nenhum professor na base de dados</p> : 
            (
                <ul>
                    {teacher.map((t) => (
                        <li key={t.id}>
                            {editingId === t.id ? (
                                <>
                                <div>
                                <h3>Dados pessoais</h3>
                                <input
                                type="text"
                                placeholder="Digite o nome"
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                />
                                <input
                                type="text"
                                placeholder="Digite o CPF"
                                value={newCpf}
                                onChange={(e) => setNewCpf(maskCpf(e.target.value))}
                                />
                                <input
                                type="number"
                                placeholder="Digite o número da matrícula"
                                value={newLicense}
                                onChange={(e) => setNewLicense(e.target.value)}
                                />
                                <select 
                                value={newFormation} 
                                onChange={(e) => setNewFormation(e.target.value)} 
                                style={{ color: newFormation ? "#000" : "#888" }}
                                >
                                    <option value="" disabled hidden>Escolha uma área de atuação:</option>
                                    <option value="Matemática">Matemática</option>
                                    <option value="Português">Português</option>
                                    <option value="Ciências">Ciências</option>
                                    <option value="História">História</option>
                                    <option value="Artes visuais e corporais">Artes visuais e corporais</option>
                                </select>
                                </div>
                                <div>
                                <h3>Contato</h3>
                                <input
                                type="email"
                                placeholder="Digite o email"
                                value={newEmail}
                                onChange={(e) => setNewEmail(e.target.value)}
                                />
                                <input
                                type="text"
                                placeholder="Digite o número de telefone"
                                value={newPhone}
                                onChange={(e) => setNewPhone(maskPhone(e.target.value))}
                                />
                                </div>
                                <div>
                                <h3>Endereço</h3>
                                <input
                                type="text"
                                placeholder="Digite o endereço"
                                value={newStreet}
                                onChange={(e) => setNewStreet(e.target.value)}
                                />
                                <input
                                type="number"
                                placeholder="Digite o número da casa"
                                value={newNumber}
                                onChange={(e) => setNewNumber(e.target.value)}
                                />
                                <input
                                type="text"
                                placeholder="Digite a cidade"
                                value={newCity}
                                onChange={(e) => setNewCity(e.target.value)}
                                />
                                <input
                                type="text"
                                placeholder="Digite CEP"
                                value={newCep}
                                maxLength={9}
                                onChange={(e) => setNewCep(maskCep(e.target.value))}
                                />
                                <select
                                value={newUf}
                                onChange={(e) => setNewUf(e.target.value)}
                                >
                                <option value="" disabled hidden>
                                    Selecione seu estado (UF):
                                </option>
                                <option value="AC">Acre (AC)</option>
                                <option value="AL">Alagoas (AL)</option>
                                <option value="AP">Amapá (AP)</option>
                                <option value="AM">Amazonas (AM)</option>
                                <option value="BA">Bahia (BA)</option>
                                <option value="CE">Ceará (CE)</option>
                                <option value="DF">Distrito Federal (DF)</option>
                                <option value="ES">Espírito Santo (ES)</option>
                                <option value="GO">Goiás (GO)</option>
                                <option value="MA">Maranhão (MA)</option>
                                <option value="MT">Mato Grosso (MT)</option>
                                <option value="MS">Mato Grosso do Sul (MS)</option>
                                <option value="MG">Minas Gerais (MG)</option>
                                <option value="PA">Pará (PA)</option>
                                <option value="PB">Paraíba (PB)</option>
                                <option value="PR">Paraná (PR)</option>
                                <option value="PE">Pernambuco (PE)</option>
                                <option value="PI">Piauí (PI)</option>
                                <option value="RJ">Rio de Janeiro (RJ)</option>
                                <option value="RN">Rio Grande do Norte (RN)</option>
                                <option value="RS">Rio Grande do Sul (RS)</option>
                                <option value="RO">Rondônia (RO)</option>
                                <option value="RR">Roraima (RR)</option>
                                <option value="SC">Santa Catarina (SC)</option>
                                <option value="SP">São Paulo (SP)</option>
                                <option value="SE">Sergipe (SE)</option>
                                <option value="TO">Tocantins (TO)</option>
                                </select>
                                <br/>
                                <br/>
                                <button onClick={() => handleSave(t.id)}>Salvar</button>
                                </div>
                                </>
                            )
                        :
                        (
                            <>
                             <span>{t.name} - {t.formation}</span>
                            <button onClick={() => handleEdit(t)}>Editar</button>
                            <button onClick={() => handleDelete(t.id)}>Deletar</button>
                               <button
                                onClick={() => setProfessorVisivel(professorVisivel === t.id ? null : t.id)}
                                >
                                {professorVisivel === t.id ? "Fechar" : "Visualizar"}
                                </button>

                                {professorVisivel === t.id && (
                                <Visualizar teacher={teacher} id={t.id} />)}
                            </>

                        )
                        }
                        </li>
                    ))}
                </ul>
            )
            }
        </div>
    )
}
export default Lista;