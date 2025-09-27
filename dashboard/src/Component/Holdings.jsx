import Watchlist from "./Watchlist";
import Home from "./Home";

import axios from 'axios'
import React, {useState,useEffect} from 'react'

export default function Holdings() {

  
  const [allHoldings,setAllHoldings]=useState([]);
  
  useEffect(()=>{
   axios.get('http://localhost:3002/showHoldings').then((res)=>{
    
    setAllHoldings(res.data);
   })
  },[])

  return (
    <>
      <Watchlist />
      <Home />

     


      <div
        className="container border"
        style={{
          position: "absolute",
          left: "360px",
          height: "510px",
          width: "66.7%",
          overflow:"auto",
           zIndex:"1000"
        }}
      >
        
        

        <table className="table m-2 " style={{ fontSize: "12px"}}>
          <thead>
            <tr className="border " style={{ fontSize: "15px" }}>
              <th>Investment</th>
              <th>Qty</th>
              <th>Avg.cost</th>
              <th>LTP</th>
              <th>Cur.val</th>
              <th>P&L</th>
              <th>Netchg.</th>
              <th>Daychg.</th>
            </tr>
          </thead>
          <tbody>


          {allHoldings.map((stock, index) => {
            const currValue = stock.price * stock.qty;

            const isProfit = currValue - stock.avg * stock.qty >= 0.0;
            let profClass = isProfit ? "profit" : "loss";
           
            const dayClass = stock.isLoss ? "loss" : "profit";
            return (
             
                <tr key={index} className="border ">
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{currValue.toFixed(2)}</td>
                  <td className={profClass}>{(currValue-stock.avg*stock.qty).toFixed(2)}</td>
                  <td>{stock.net}</td>
                  <td>{stock.day}</td>
                </tr>
             
            );
          })}
           </tbody>
        </table>
        {}
      </div>
    </>
  );
}
