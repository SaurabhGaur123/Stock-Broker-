import React from "react";

function Award() {
  return (
    <div className="container mt-5 ">
      <div className="row mt-5 p-5">
        <div className="col p-5">
          <img
            src="Photos/largestBroker.svg"
            alt=""
            style={{ width: "250px" }}
          />
        </div>
        <div className="col mt-5 ">
          <h2 style={{ fontSize: "18px" }}> Largest stock Brocker in India </h2>
          <h5 style={{ fontSize: "10px", color: "#666666" }}>
            2+ million Zerodha client contribute to over 15% of all reatail
            order volume in india by daily trading and investing in :
          </h5>
          <div className="container  mt-4 ">
            <ul>
              <div className="row">
                <div className="col" style={{ fontSize: "10px" }}>
                  <li >Futures and options</li>
                  <li>Commodity derivatives</li>
                  <li>Currency derivatives</li>
                </div>
            
             
                <div className="col" style={{ fontSize: "10px" }}>
                  <li>Stock & IPOs</li>
                  <li> Direct mutual fund</li>
                  <li>Bonds and Government</li>
                </div>
              </div>
            </ul>
            <div><img src="Photos/pressLogos.png" alt="" style={{width:"300px"}} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Award;
