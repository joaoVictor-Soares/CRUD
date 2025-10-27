import { useState } from "react";
import "../styles/Registro.css"

function Registro({teacher, setTeacher}){

    //nome
    const [name, setName] = useState("");
    //cpf
    const [cpf, setCpf] = useState("");
    //matricula
    const [license, setLicense] = useState("");
    //formação
    const [formation, setFormation] = useState("");
    //email
    const [email, setEmail] = useState("");
    //telefone
    const [phone, setPhone] = useState("");
    //logradouro
    const [street, setStreet] = useState("");
    //número da casa
    const [number, setNumber] = useState("");
    //cidade
    const [city, setCity] = useState("");
    //cep
    const [cep, setCep] = useState("");
    //uf
    const [uf, setUf] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const newTeacher = {
            id: Date.now(), name, cpf, license, formation, email, phone, street, number, city, cep, uf
        };

        setTeacher([...teacher, newTeacher]);
        setName("");
        setCpf("");
        setLicense("");
        setFormation("");
        setEmail("");
        setPhone("");
        setStreet("");
        setNumber("");
        setCity("");
        setCep("");
        setUf("");

        alert("Professor registrado!");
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
        <div className="dados-container">
            <h2>Registrar Professor</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                    <h3>Dados pessoais</h3>
                    <input
                    type="text"
                    placeholder="Digite o nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    />
                    <input
                    type="text"
                    placeholder="Digite o CPF (000.000.000-00)"
                    value={cpf}
                    onChange={(e) => setCpf(maskCpf(e.target.value))}
                    maxLength={14}
                    required
                    />
                    <input
                    type="number"
                    placeholder="Digite o número da matrícula"
                    value={license}
                    onChange={(e) => setLicense(e.target.value)}
                    required
                    />
                    <select 
                    value={formation} 
                    onChange={(e) => setFormation(e.target.value)} 
                    required
                    style={{ color: formation ? "#000" : "#888" }}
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    />
                    <input
                    type="text"
                    placeholder="Digite o número de telefone (00)0000-000"
                    value={phone}
                    onChange={(e) => setPhone(maskPhone(e.target.value))}
                    required
                    />
                    </div>
                    <div>
                    <h3>Endereço</h3>
                    <input
                    type="text"
                    placeholder="Digite o endereço"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    required
                    />
                    <input
                    type="number"
                    placeholder="Digite o número da casa"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    required
                    />
                    <input
                    type="text"
                    placeholder="Digite a cidade"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    />
                    <input
                    type="text"
                    placeholder="Digite CEP"
                    value={cep}
                    maxLength={9}
                    onChange={(e) => setCep(maskCep(e.target.value)
                    )}
                    required
                    />
                    <select
                    value={uf}
                    onChange={(e) => setUf(e.target.value)}
                    required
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
                    </div>
                     <button type="submit">Registrar Professor</button>
                </form>
        </div>
    )
}
export default Registro;