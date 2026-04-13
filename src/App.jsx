import { useEffect, useRef, useState } from "react";
import "./App.css";

const Validador = () =>{
  const [password, setPassword] = useState("");
  const [ requirements, setRequirements] = useState({
    uppercase: false,
    lowercase: false,
    number: false,
    specialChar: false,
    length: false
  })


  const checkPassword = (password) => {
    const upadateRequirements = {
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      specialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
      length: password.length >= 8
    }
    setRequirements(upadateRequirements);
  }

  const handleChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    checkPassword(newPassword);
  }


  const w = Object.values(requirements).includes(false);



  const handleButtonClick = () => {
    if(!isButtonDisabled){
      console.log("Botão clicado");
      
    }
  }



  return(
    <div className="passorwd">
      <div className="box">
        <input type="password"  value = {password} onChange={handleChange} />
        <button className="button"onClick={handleButtonClick} disabled={isButtonDisabled}>
          Verificar
        </button>
      </div>

      <ul className="list">
        <li className={requirements.uppercase ? "valid" : "invalid"}>Letra maiúscula</li>
        <li className={requirements.lowercase ? "valid" : "invalid"}>Letra minúscula</li>
        <li className={requirements.number ? "valid" : "invalid"}>Número</li>
        <li className={requirements.specialChar ? "valid" : "invalid"}>Caractere especial</li>
        <li className={requirements.length ? "valid" : "invalid"}>Comprimento mínimo de 8 caracteres</li>
      </ul>
    </div>
  )

}

export default Validador;
