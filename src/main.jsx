import { StrictMode } from "react";

import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import HomePage from "./home/HomePage.jsx";

import { BrowserRouter, Routes, Route,useLocation } from "react-router-dom";
import ReactDOM from "react-dom/client";
import React from "react";

import Home from "./Component/Home.jsx";
import Holdings from "./Component/Holdings.jsx";
import Dashboard from "./Component/Dashboard.jsx";
import Orders from "./Component/Orders.jsx";
import Positions from "./Component/Positions.jsx";
import Funds from "./Component/Funds.jsx";
import Apps from "./Component/Apps.jsx";

import SignUp from "./signup/Signup.jsx";
import SignUpForm from "./signup/SignUpForm.jsx";
import AboutPage from "./about/AboutPage.jsx";
import ProductPage from "./product/ProductPage.jsx";
import PricingPage from "./pricing/PricingPage.jsx";
import SupportPage from "./support/SupportPage.jsx";

import Navbar from "./home/Navbar.jsx";
import Footer from "./Footer.jsx";
import Brokerage from "./pricing/Brokerage.jsx";

import Equity from "./pricing/Equity.jsx";
import Currency from "./pricing/Currency.jsx";
import Commodity from "./pricing/Commodity.jsx";

import LoginForm from "./signup/LoginForm.jsx";



const Layout=()=>{


  const location=useLocation();

  const hideHeaderFooter=["/dashboard",
    "/holdings",
    "/positions",
    "/funds",
    "/apps",
    "/orders","/app","/*"];

   const shouldHide=hideHeaderFooter.includes(location.pathname)
  return(
    <>
     {!shouldHide && <Navbar/>}

<Routes>
      <Route path="/" element={<App />}></Route>
      <Route path="/signup" element={<SignUp />}></Route>
      <Route path="/signUpForm" element={<SignUpForm/>}></Route>
      <Route path="/loginForm" element={<LoginForm/>}></Route>
      <Route path="/about" element={<AboutPage />}></Route>
      <Route path="/product" element={<ProductPage />}></Route>
      <Route path="/pricing" element={<PricingPage />}></Route>
      <Route path="/support" element={<SupportPage />}></Route>

 <Route path="/*" element={<Home/>}>
        Home
      </Route>
      <Route path="/dashboard" element={<Dashboard/>}>
        Dashboard
      </Route>
      <Route path="/holdings" element={<Holdings/>}>
        Holdings
      </Route>
      <Route path="/positions" element={<Positions/>}>
        Positions
      </Route>
      <Route path="/funds" element={<Funds/>}>
        Funds
      </Route>
      <Route path="/apps" element={<Apps/>}>
        Apps
      </Route>
      <Route path="/orders" element={<Orders/>}>
        Orders
      </Route>
      <Route path="/app" element={<App/>}>
        Orders
      </Route>


      <Route
        path="/currency"
        element={
          <Currency
            chargesHeading_1=""
            chargesHeading_2="	Currency futures"
            chargesHeading_3="Currency options"
            horiLink_1="Brokerage"
            horiLink_2=" 0.03% or ₹ 20/executed order whichever is lower"
            horiLink_3="	₹ 20/executed order"
            horiLink_4="STT/CTT"
            horiLink_5="No STT  "
            horiLink_6="	No STT"
            horiLink_7="Transaction charges"
            horiLink_8=" NSE: 0.00035%
BSE: 0.00045%"
            horiLink_9="NSE: 0.0311%
BSE: 0.001%"
            horiLink_10="GST"
            horiLink_11="18% on (brokerage + SEBI charges + transaction charges)"
            horiLink_12="18% on (brokerage + SEBI charges + transaction charges)"
            horiLink_13="SEBI charges"
            horiLink_14="₹10 / crore"
            horiLink_15="₹10 / crore"
            horiLink_16="Stamp charges"
            horiLink_17="0.0001% or ₹10 / crore on buy side"
            horiLink_18="0.0001% or ₹10 / crore on buy side"
          />
        }
      ></Route>
      <Route
        path="/equity"
        element={
          <Equity
            chargesHeading_1=""
            chargesHeading_2="		Equity delivery"
            chargesHeading_3="Equity intraday"
            chargesHeading_4="F&O - Futures"
            chargesHeading_5="F&O - Options"
            horiLink_1="Brokerage"
            horiLink_2=" Zero Brokerage"
            horiLink_3="	0.03% or Rs. 20/executed order whichever is lower"
            horiLink_4="0.03% or Rs. 20/executed order whichever is lower"
            horiLink_5="Flat Rs. 20 per executed order  "
            horiLink_6="STT/CTT"
            horiLink_7="0.1% on buy & sell"
            horiLink_8=" 0.025% on the sell side"
            horiLink_9="0.02% on the sell side"
            horiLink_10="0.125% of the intrinsic value on options that are bought and exercised"
            horiLink_11="Transaction charges"
            horiLink_12="NSE: 0.00297%
BSE: 0.00375%"
            horiLink_13="NSE: 0.00297%
BSE: 0.00375%"
            horiLink_14="NSE: 0.00173%
BSE: 0"
            horiLink_15="NSE: 0.03503% (on premium)
BSE: 0.0325% (on premium)"
            horiLink_16="GST"
            horiLink_17="18% on (brokerage + SEBI charges + transaction charges)"
            horiLink_18="18% on (brokerage + SEBI charges + transaction charges)"
            horiLink_19="18% on (brokerage + SEBI charges + transaction charges)"
            horiLink_20="18% on (brokerage + SEBI charges + transaction charges)"
            horiLink_21="SEBI charges"
            horiLink_22="₹10 / crore"
            horiLink_23="₹10 / crore"
            horiLink_24="₹10 / crore"
            horiLink_25="₹10 / crore"
            horiLink_26="Stamp charges	"
            horiLink_27="0.015% or ₹1500 / crore on buy side"
            horiLink_28="0.003% or ₹300 / crore on buy side"
            horiLink_29="0.002% or ₹200 / crore on buy side"
            horiLink_30="0.003% or ₹300 / crore on buy side"
          />
        }
      ></Route>
      <Route
        path="/commodity"
        element={
          <Currency
            chargesHeading_1=""
            chargesHeading_2="	Commodity futures"
            chargesHeading_3="Commodity options"
            horiLink_1="Brokerage"
            horiLink_2=" 0.03% or Rs. 20/executed order whichever is lower"
            horiLink_3="	₹ 20/executed order"
            horiLink_4="STT/CTT"
            horiLink_5="0.01% on sell side (Non-Agri) "
            horiLink_6="	0.05% on sell side"
            horiLink_7="Transaction charges"
            horiLink_8=" MCX: 0.0021%
NSE: 0.0001%"
            horiLink_9="MCX: 0.0418%
NSE: 0.001%"
            horiLink_10="GST"
            horiLink_11="18% on (brokerage + SEBI charges + transaction charges)"
            horiLink_12="18% on (brokerage + SEBI charges + transaction charges)"
            horiLink_13="SEBI charges"
            horiLink_14="Agri:
₹1 / crore
Non-agri:
₹10 / crore"
            horiLink_15="₹10 / crore"
            horiLink_16="Stamp charges"
            horiLink_17="0.002% or ₹200 / crore on buy side"
            horiLink_18="0.003% or ₹300 / crore on buy side"
          />
        }
      >
        Commodity
      </Route>
    </Routes>


     {!shouldHide && <Footer/>}
    </>
  )
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  
  <Layout/>
  </BrowserRouter>
);
