import React from "react";

export default function Education() {
  return (
    <div>
      <div className="container mt-5 ">
        <div className="row mt-5 p-5">
          <div className="col p-5">
            <img src="Photos/education.svg" alt="" style={{ width: "250px" }} />
          </div>
          <div className="col mt-5 ">
            <h3 style={{fontSize:"20px"}}> Free and open market education </h3>
            <p>
              Varsity, the largest online stock market education book in the
              world covering everything from the basics to advanced trading.
            </p>
            <a href="">Varsity →</a>
            <p>
              TradingQ&A, the most active trading and investment community in
              India for all your market related queries.
            </p>
            <a href="">TradinQ&A →</a>
          </div>
        </div>
      </div>
    </div>
  );
}
