import React from "react";
import { useNavigate } from "react-router-dom";

export function Logout(){
    const navigate = useNavigate();
    const handleLogout = ()=>{
        localStorage.removeItem("token");
        navigate('/login');
    }
    return(
        <>
         <p>Logout</p>
         <button onClick={handleLogout}>Logout</button>
        </>
    )
}