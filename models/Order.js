const mongoose = require("mongoose");

const orderSchema =
new mongoose.Schema({

    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    customerName:String,

    phone:String,

    address:String,

    paymentMethod:String,

    total:Number,

    totalProducts:{
        type:Number,
        default:0
    },

    status:{
        type:String,
        default:"\u0110ang x\u1eed l\u00fd"
    },

    createdAt:{
        type:Date,
        default:Date.now
    }

});

module.exports =
mongoose.model(
    "Order",
    orderSchema
);
