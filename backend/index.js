const express = require("express");
const app = express();
const cors = require("cors");
const bodyparser = require("body-parser");



app.use(cors());

app.use(bodyparser.json());



require("dotenv").config();

const mongoose = require("mongoose");

const { PositionsModel } = require("./model/PositionsModel");
const { HoldingsModel } = require("./model/HoldingsModel");
const { OrdersModel } = require("./model/OrderModel");
const { UserModel } = require("./model/UserModel");

const AuthRouter=require('./Router/Router')

app.use('/auth',AuthRouter);

const PORT = process.env.PORT || 3002;

const url = process.env.MONGO_URL;

app.listen(PORT, () => {
  console.log("App started");
  mongoose.connect(url);
  console.log("DB connected");
});


app.get("/showHoldings", async (req, res) => {
  const allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/showPositions", async (req, res) => {
  const allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

app.get("/showOrders", async (req, res) => {
  const allOrders = await OrdersModel.find({});
  res.json(allOrders);
});

app.post("/addOrders", async (req, res) => {
  const order = req.body;

  const ifExits = await OrdersModel.findOne({ name: req.body.name });

  if (ifExits) {
    console.log("break");
    const toltalPrice = ifExits.qty * ifExits.price;
    console.log(toltalPrice);
    const newTotalPrice = parseInt(req.body.qty) * parseInt(req.body.price);
    console.log(newTotalPrice);
    const totalValue = toltalPrice + newTotalPrice;
    console.log(totalValue);
    const totalQty = ifExits.qty + parseInt(req.body.qty);
    console.log(totalQty);
    const currPrice = totalValue / totalQty;
    const currQty = ifExits.qty + parseInt(req.body.qty);
    console.log(currQty);
    console.log(currPrice);

    //  const  newPrice=ifExits.price + parseInt(req.body.price);
    const result = await OrdersModel.updateOne(
      { name: req.body.name },
      { $set: { qty: currQty, price: currPrice, mode: "Buy" } }
    );
    res.status(201).json({
      msg: "success",
      result,
    });
  } else {
    console.log(order);

    const newOrder = new OrdersModel(order);

    await newOrder.save();
  }

  res.status(201).json({
    msg: "success",
    res: order,
  });
});


app.put("/removeOrders", async (req, res) => {
  const currQty = await OrdersModel.findOne({ name: req.body.name });

  try {
    if (currQty.qty >= req.body.qty && currQty.price >= req.body.price) {
      const afterSell = currQty.qty - req.body.qty;
      const updatedPrice = currQty.price - req.body.price;
      console.log(afterSell);
      if (afterSell <= 0) {
        await currQty.deleteOne();
      }
      const result = await OrdersModel.updateOne(
        { name: req.body.name },
        { $set: { qty: afterSell, price: updatedPrice, mode: "Sell" } }
      );
      res.status(201).json({
        msg: "success",
        result,
      });
    } else {
      res.status(500).json({
        msg: "server error wrong input ",
      });
    }
  } catch (error) {
    res.status(500).json({
      msg: "server error while updating ",
    });
  }
});




