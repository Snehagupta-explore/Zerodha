const {Schema}=require("mongoose")
const orderSchema=new Schema({
    name: String,
    price: Number,
    percent: String,
    mode:String,
})
module.exports=(orderSchema)