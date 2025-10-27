import React from "react";
import {Link} from "react-router-dom";
import "../styles/NavBar.css"
function NavBar(){
    return(
        <nav className="navbar">
            <h>Sistema de Cadastro de professores</h>
            <ul>
                <li><Link to="/">Início</Link></li>
                <li><Link to="/registro">Inserir novo professor</Link></li>
                <li><Link to="/listar">Listar professores</Link></li>
            </ul>
        </nav>
    )
}
export default NavBar;