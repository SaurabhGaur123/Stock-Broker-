import { useState } from "react";
import React from "react";

import ReactDOM from "react-dom/client";

import { watchlist } from "/data/Data";

import { Tooltip, Grow } from "@mui/material";



import axios from  'axios'

import { Link } from "react-router-dom"

import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";


export default function Watchlist() {
  const [action, setAction] = useState(false);
  const [sell, setSell] = useState(false);
  const [name, setName] = useState("");
  

  return (
    <>
      <div
        className="border m-2 mx-4"
        style={{
          height: "560px",
          width: "320px",
          position: "absolute",
          top: "0px",
        }}
      >
        <div
          className="border m-1 d-flex p-2"
          style={{ height: "40px", justifyItems: "center" }}
        >
          <div className=" mx-3 ">
            {" "}
            <p style={{ fontSize: "10px" }}>NIFTY50</p>
          </div>
          <div className="mx-3">
            {" "}
            <p style={{ fontSize: "10px" }}>0.00</p>
          </div>
          <div className="mx-4">
            {" "}
            <p style={{ fontSize: "10px" }}>SENSEX</p>
          </div>
          <div>
            {" "}
            <p style={{ fontSize: "10px" }}>0.00</p>
          </div>
        </div>

        <div className="row border mx-1 d-flex ">
          <div className="col m-2 text-muted " style={{ fontSize: "10px" }}>
            Search eg: info,bse,nifty fut weekly ,gold mcx
          </div>
          <div className="col-2 text-muted p-2 " style={{ fontSize: "10px" }}>
            {watchlist.length}
          </div>
        </div>

        <div>
          {watchlist.map((stock, index) => {
            return (
              <WatchlistItem stock={stock} key={index} setSell={setSell} setAction={setAction} setName={setName} />
            );
          })}
        </div>

        <div
          style={{
            position: "absolute",
            left: "110%",
            top: "300px",
            zIndex: "9999",
            pointerEvents: "auto",
            height: "240px",
            width: "352px",
          }}
        >
          {action && <ActionClick name={name} setAction={setAction}  />}
          {sell && < SellOrder name={name} setSell={setSell}  />}
          
        </div>

      </div>
    </>
  );
}

const WatchlistItem = ({ stock, setAction , setName, setSell}) => {
  const [showWatchlistAction, setshowWatchlistAction] = useState(false);

  const handleMouseEnter = (e) => {
    setshowWatchlistAction(true);
    console.log(stock.name);

  
  };
  const handleMouseLeave = (e) => {
    setshowWatchlistAction(false);
  };
  return (
    <>
      <div
        className=" container-2 text-center "
        style={{ listStyleType: "none", height: "40px" }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div
          className="d-flex border-top text-muted  p-1 row "
          style={{
            fontSize: "11px",
            width: "100%",
            position: "relative",
            left: "11px",
          }}
        >
          <div className="col-1">
            {" "}
            <div className={stock.isDown ? "down" : "up"}> {stock.name}</div>
          </div>
          <div className="col ">
            {showWatchlistAction && <Pop setAction={setAction} stock={stock} setName={setName} setSell={setSell} />}
          </div>

          <div className="  col-2">{stock.percent} </div>
          <div className="col-1 text-center">
            {" "}
            {stock.isDown ? (
              <KeyboardArrowDown className="down" />
            ) : (
              <KeyboardArrowUp className="up" />
            )}
          </div>
          <div className="col">{stock.price}</div>
        </div>
      </div>
    </>
  );
};

const Pop = ({ setAction, stock, setName,setSell  }) => {


 const handleBuyClick = (e)=>{
   setAction(true);
   setName(stock.name);
 }

 const handleSellClick = (e)=>{
  setSell(true);
  setName(stock.name);
 }

 


  return (
    <>
      <div
        className=" d-flex "
        style={{
          position: "relative",
          top: "3px",
          left: "120px",
          backgroundColor: "white",
          width: "100px",
        }}
      >
        <div className="p-1">
          {" "}
          <button
            style={{
              backgroundColor: "#66c2ff",
              borderRadius: "6px",
              outline: "none",
              border: "none",
            }}
            onClick={handleBuyClick}
          >
            Buy
          </button>
        </div>
       
        <div className="p-1">
          {" "}
          <button
            style={{
              backgroundColor: "#ff6600",
              borderRadius: "6px",
              outline: "none",
              border: "none",
            }}
            onClick={handleSellClick}
          >
            Sell
          </button>
        </div>
      
        <div className="p-1" style={{ backgroundColor: "white" }}>
          {" "}
          <button
            style={{ borderRadius: "6px", outline: "none", border: "none" }}
          >
            <i class="fa-solid fa-square-poll-vertical"></i>
          </button>
        </div>
        <div className="p-1" style={{ backgroundColor: "white" }}>
          <button
            style={{ borderRadius: "6px", outline: "none", border: "none" }}
          >
            <i class="fa-solid fa-ellipsis"></i>
          </button>
        </div>
      </div>
   
    </>
  );
};

const ActionClick = ({name,setAction}) => {

 const [qty,setQty]=useState("")
 const [price,setPrice]=useState("")
 
const mode="Buy"

 const  handleSubmit= async (e)=> {
  
  try {
     const res = await axios.post('http://localhost:3002/addOrders',{
      qty,
      price,
      name,
      mode
      
     });
  } catch (e) {
    console.log(e)
  } 
  }


  const handleCancel=()=>{
    setAction(false);
  }

  return (
    <>
   
      <div
        className="container p-4 border"
        style={{ height: "100%", width: "100%", backgroundColor: "white" }}
      >
        <form onSubmit={handleSubmit}>
          <div className="d-flex container">
            <input
              style={{ width: "100px", height: "50px", marginLeft: "20px" }}
              type="number"
              value={qty}
               onChange={(e) => setQty(e.target.value)}
              placeholder="Qty"
            />
            <input
              style={{ width: "100px", height: "50px", marginLeft: "40px" }}
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Price"
            />
          </div>
          <div className="">
            <p className="text-center mt-3" style={{ fontSize: "15px" }}>
              Margin Required rs:142
            </p>
          </div>
          <div className="d-flex mx-5">
            <div>
              <button  style={{ width: "100px" }} className="btn btn-primary">
                Buy
              </button>
            </div>
            <div className="mx-3">
              <button onClick={handleCancel}  style={{ width: "100px" }} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};



const SellOrder = ({name,setSell})=>{

  const [qty,setQty]=useState("")
 const [price,setPrice]=useState("")
 
const mode="Sell"
console.log(name);

 const  handleSubmit= async (e)=> {
  
  try {
     const res = await axios.put('http://localhost:3002/removeOrders',{
      qty,
      price,
      name,
      mode
      
     });
  } catch (e) {
    console.log(e)
  } 
  }


  const handleCancel=()=>{
    setSell(false);
  }

  return(
    <>

     <div
        className="container p-4 border"
        style={{ height: "100%", width: "100%", backgroundColor: "white" }}
      >
        <form onSubmit={handleSubmit}>
          <div className="d-flex container">
            <input
              style={{ width: "100px", height: "50px", marginLeft: "20px" }}
              type="number"
              value={qty}
               onChange={(e) => setQty(e.target.value)}
              placeholder="Qty"
            />
            <input
              style={{ width: "100px", height: "50px", marginLeft: "40px" }}
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Price"
            />
          </div>
          <div className="">
            <p className="text-center mt-3" style={{ fontSize: "15px" }}>
              Margin Required rs:142
            </p>
          </div>
          <div className="d-flex mx-5">
            <div>
              <button  style={{ width: "100px" }} className="btn btn-primary">
                Sell
              </button>
            </div>
            <div className="mx-3">
              <button onClick={handleCancel}  style={{ width: "100px" }} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}
