import Watchlist from "./Watchlist";
import Home from "./Home";
import { useEffect, useState } from "react";

import axios from 'axios'

export default function Positions() {


  const [allPositions,setAllPositions]=useState([]);

  useEffect(()=>{
    axios.get('http://localhost:3002/showPositions').then((res)=>{
      setAllPositions(res.data);
    })
  })


  return (
    <>
      <Watchlist />
      <Home />
      <div
        className="container border "
        style={{
          position: "absolute",
           zIndex:"1000",
          left: "360px",
          height: "510px",
          width: "66.7%",
          overflow:"auto"
        }}
      >
        <table class="table " style={{fontSize:"15px"}}>
          <tr>
            <th scope="col">Product</th>
            <th scope="col">Instrument</th>
            <th scope="col">Qty</th>
            <th scope="col">Avg</th>
            <th scope="col">LTP</th>
            <th scope="col">P&L</th>
            <th scope="col">day</th>
          </tr>
          {allPositions.map((stock,index)=>{
             const currValue=stock.price*stock.qty;
             const isProfit=currValue-stock.avg*stock.qty >= 0.0;
             const profClass= isProfit ? "profit" : "loss"
             const dayClass=stock.isLoss ? "loss" :"profit"
             return(
              <tr key={index} style={{fontSize:"12px"}} className="border text-muted">
              <td scope="col" >{stock.product}</td>
              <td scope="col">{stock.name}</td>
              <td scope="col">{stock.qty}</td>
              <td scope="col">{stock.avg}</td>
              <td scope="col">{stock.price.toFixed(2)}</td>
              <td scope="col" className={profClass}>{(currValue-stock.avg*stock.qty).toFixed(2)}</td>
              <td scope="col">{stock.day}</td>
            </tr>
             )
          })}
        </table>
      </div>
    </>
  );
}
