const {model} =require("mongoose")
const {OrderSchema}=require("../schema/OrderSchema")
const Ordermodel=new model("order",OrderSchema)
module.exports=(Ordermodel)