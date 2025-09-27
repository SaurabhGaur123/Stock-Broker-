import React from "react";

export default function Princing() {
  return (
    <div className="container mt-5 p-5">
      <div className="row">
        <div className="col">
          <h3>Unbeatable pricing</h3>
          <p>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="">See Pricing →</a>
        </div>
        <div className="col">
          <div className="row border">
            <div className="col border">
              <h2> ₹ 0</h2>
              <p style={{fontSize:"12px"}}>Free account opening</p>
            </div>
            <div className="col border">
              <h2> ₹ 20</h2>
              <p style={{fontSize:"12px"}}>Free equity delivery and direct mutual funds</p>
            </div>
            <div className="col">
              <h2> ₹ 30</h2>
              <p style={{fontSize:"12px"}}>Intraday and F&O   </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
