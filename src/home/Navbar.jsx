import React, { useState } from "react";

import axios from 'axios'

import { Link,useInRouterContext,useNavigate } from "react-router-dom";

export default function Navbar() {
  const [profile, setProfile] = useState(false);

  const handleMouseEnter = () => {
    setProfile(true);
  };

  return (
    <div className="row ms-5 p-2 border ">
      <div className="col">
        <Link to="/">
          {" "}
          <img src="Photos/logo.svg" alt="" style={{ width: "25%" }} />
        </Link>
      </div>
      <div
        className="col  p-2 d-flex"
        style={{ color: "black", fontSize: "13px" }}
      >
        <div className="col ">
          {" "}
          <Link to="/signup" className="text-muted">
            Sign Up
          </Link>{" "}
        </div>
        <div className="col">
          {" "}
          <Link to="/about" className="text-muted">
            About
          </Link>{" "}
        </div>
        <div className="col">
          {" "}
          <Link to="/product" className="text-muted">
            Products
          </Link>{" "}
        </div>
        <div className="col">
          {" "}
          <Link to="/pricing" className="text-muted">
            Pricing{" "}
          </Link>{" "}
        </div>
        <div className="col">
          {" "}
          <Link to="/support" className="text-muted">
            Support
          </Link>{" "}
        </div>
        <div className="col" onClick={handleMouseEnter}>
          <i class="fa-solid fa-bars">
            {profile && <Profile setProfile={setProfile} />}
          </i>
        </div>
      </div>
    </div>
  );
}

const Profile = ({ setProfile}) => {

  const navigate=useNavigate();
  const handleMouseLeave = () => {
    setProfile(false);
  };


  const handleclick= async ()=>{
      const email=localStorage.getItem("userEmail");

       if(!email){
      navigate('/signUpForm');
      return;
    }
  
    try {
      const res= await axios.post('http://localhost:3002/auth/check-kite-sub',{
        email,
      })

     console.log(res);
   

      if(res.data.isSubscribed){
        navigate('/*');

      }else{
        alert('You have not subscibed to the kite ');
        navigate('/pricing');
      }


    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <div
        onMouseLeave={handleMouseLeave}
        className="container p-3 m-3 border"
        style={{
          position: "absolute",
          right: "65px",
          top: "50px",
          backgroundColor: "white",
          height: "150px",
          width: "350px",
        }}
      >
        
        <div className=" d-flex">
          <div  onClick={handleclick} className="p-2 border" style={{ width: "70px", height: "80px" }}>
            {" "}
           <img 
              className="p-2"
              style={{ height: "40px", display: "flex" }}
              src="Photos/kite-logo.svg"
              alt="" 
            />{" "}
            <p className="p-1" style={{ fontSize: "10px" }}>
              Kite
            </p>{" "}
            <img />
          </div>
          
          <div
            className="p-1 border text-center mx-1"
            style={{ width: "70px", height: "80px" }}
          >
            {" "}
            <img style={{ height: "50px" }} src="Photos/coin.svg" alt="" />
            <p className="p-1" style={{ fontSize: "10px" }}>
              Console
            </p>{" "}
            <img />{" "}
          </div>
          <div
            className="mx-1 border text-center"
            style={{ width: "80px", height: "80px" }}
          >
            {" "}
            <img style={{ height: "50px" }} src="Photos/console.svg" alt="" />
            <p className="p-1" style={{ fontSize: "10px" }}>
              Coin
            </p>{" "}
            <img />
          </div>
          <div
            className="mx-1 border text-center"
            style={{ width: "80px", height: "80px" }}
          >
            {" "}
            <img
              style={{ height: "50px" }}
              src="Photos/kite-connect.svg"
              alt=""
            />
            <p className="p-1" style={{ fontSize: "10px" }}>
              Kite-Connect
            </p>{" "}
            <img />
          </div>
        </div>
         <div className="p-3 d-flex"  >
         <Link  to={"/signUpForm"}>  <div className="px-1"><button style={{fontSize:"12px"}} className="btn btn-primary p-1">SignUP</button></div></Link>
         <Link to={"/LoginForm"}><div><button style={{fontSize:"12px"}} className="btn btn-primary p-1">Login</button></div> </Link>
         </div>
        
        
      </div>
    </>
  );
};
