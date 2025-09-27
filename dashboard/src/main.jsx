import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import ReactDOM from "react-dom/client";
import React from "react";
import Home from "./Component/Home.jsx";
import Holdings from "./Component/Holdings.jsx";
import Dashboard from "./Component/Dashboard.jsx";
import Orders from "./Component/Orders.jsx";
import Positions from "./Component/Positions.jsx";
import Funds from "./Component/Funds.jsx";
import Apps from "./Component/Apps.jsx";



createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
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
     
    </Routes>
  </BrowserRouter>
);
