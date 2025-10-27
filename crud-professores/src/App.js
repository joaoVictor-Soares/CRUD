import React, {useState} from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import NavBar from "./NavBar/NavBar";
import Lista from "./pages/Lista";
import Home from "./pages/Home";
import Registro from "./pages/Registro";  

function App(){

  const [teacher, setTeacher] = useState([]);

  return(
    <Router>
      <NavBar></NavBar>
      <Routes>
        <Route
        path="/"
        element={
          <Home/>
        }/>

        <Route
        path="/registro"
        element={
          <Registro teacher={teacher} setTeacher={setTeacher}/>
        }/>

        <Route
        path="/listar"
        element={
          <Lista teacher={teacher} setTeacher={setTeacher}/>
        }/>
      </Routes>
    </Router>
  )
}

export default App;