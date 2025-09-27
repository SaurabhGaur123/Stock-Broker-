const {model} =require("mongoose");

const {OrdersSchema}=require('../schemas/Orders.Schema');

const OrdersModel=new model('orders',OrdersSchema);


module.exports={OrdersModel};