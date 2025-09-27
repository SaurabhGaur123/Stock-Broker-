import Home from "./Home";
import Watchlist from "./Watchlist";
import React ,{useState,useEffect} from 'react'

import axios  from "axios";

export default function Orders() {


    const [allOrders,setAllOrders]=useState([]);

  useEffect(()=>{
  axios.get("http://localhost:3002/showOrders").then((res)=>{
   
  setAllOrders(res.data);
  })
  
  
  },[])




  return (
    <>
      <Watchlist />
      <Home />
      <div
        className="container text-center border"
        style={{
          position: "absolute",
           zIndex:"1000",
          left: "360px",
          height: "510px",
          width: "66.7%",
          overflow:'auto'
        }}
      >
            
          

        <table className="table m-2 " style={{ fontSize: "12px" }}>
          <thead>
            <tr className="border " style={{ fontSize: "15px" }}>
              <th>Name</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Mode</th>
            </tr>
          </thead>
          <tbody>
            {

            allOrders.map((stock, index) => {
              

              return (
                <tr key={index} className="border ">
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.price}</td>
                  <td>{stock.mode}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
