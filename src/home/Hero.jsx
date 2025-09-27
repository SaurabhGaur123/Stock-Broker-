import React from "react";

function Hero() {
  return (
    <div className="container mt-5 " >
      <div
        className="row text-center"
        style={{ justifyContent: "center", alignItems: "center"  }}
      >
        <img src="Photos/homeHero.png" alt="" style={{ width: "80%" }} />

        <h2 className="mt-5"  >Invest in everything</h2>

        <p style={{color:"#66666"}} >

          Online platform to invest in stocks, derivatives, mutual funds, ETFs,
          bonds, and more.
        </p>

        <button className="btn  btn-primary  btn-sm col-2">Sign Up for free</button>
      </div>
    </div>
  );
}
export default Hero;
