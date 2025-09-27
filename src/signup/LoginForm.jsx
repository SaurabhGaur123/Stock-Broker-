import React, { useState } from "react";

import {useNavigate} from "react-router-dom"


import axios from "axios";


export default function LoginForm(){
    const navigate=useNavigate();

     const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    try {
      const res = await axios.post("http://localhost:3002/auth/login", {
        name,
        email,
        password,
       
      });

      const userData=res.data.user;
    
 localStorage.setItem("userEmail",userData.email);
     

     navigate("/");

    } catch (error) {
      console.log(error);
    }
  };
    return(
        <>
         <div className="container border m-5 p-5 text-center">
        <h1>  Log in to your Zerodha Account</h1>{" "}
        <form onSubmit={handleSubmit}>
          <div className="row ">
            <div className="p-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
              />
            </div>
            <div className="p-2">
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
              />
            </div>
            <div className="p-2">
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary">Submit </button>
        </form>
      </div>

        </>
    )
}