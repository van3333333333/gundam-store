const {
    isAdmin
} =
require(
    "../middleware/auth"
);
const express =
require("express");

const mongoose =
require("mongoose");

const Order =
require("../models/Order");

const Cart =
require("../models/Cart");

const router =
express.Router();

const CANCELED_STATUS =
"\u0110\u00e3 h\u1ee7y";

const activeOrdersFilter = {
    status:{
        $ne:CANCELED_STATUS
    }
};

function escapeRegex(value){
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

router.post(
"/checkout",
async(req,res)=>{

    try{

        const {

            userId,
            customerName,
            phone,
            address,
            paymentMethod

        } = req.body;

        const cartItems =
        await Cart.find({

            userId

        })

        .populate(
            "productId"
        );

        let total = 0;
        let totalProducts = 0;

        cartItems.forEach(item=>{

            total +=

            item.productId.price *

            item.quantity;

            totalProducts += item.quantity;

        });

        const order =
        new Order({

            userId,

            customerName,

            phone,

            address,

            paymentMethod,

            total,

            totalProducts,
        });

        await order.save();

        await Cart.deleteMany({

            userId

        });

        res.json({

            message:
            "Đặt hàng thành công",

            orderId:
            order._id,

            total:
            order.total,

            paymentMethod:
            order.paymentMethod

        });

    }
    catch(error){

        console.log(error);

        res.status(500).json({

            message:
            "Lỗi server"

        });

    }

});
router.put(
"/cancel/:id",
async(req,res)=>{

    try{

        const filter = {
            _id:req.params.id
        };

        if(req.body.userId){

            filter.userId =
            req.body.userId;

        }

        const order =
        await Order.findOneAndUpdate(

            filter,

            {
                status:CANCELED_STATUS
            },

            {
                new:true
            }

        );

        if(!order){

            return res.status(404).json({
                message:"Kh\u00f4ng t\u00ecm th\u1ea5y \u0111\u01a1n h\u00e0ng"
            });

        }

        res.json({
            message:"\u0110\u00e3 h\u1ee7y \u0111\u01a1n h\u00e0ng",
            order
        });

    }
    catch(error){

        console.log(error);

        res.status(500).json({
            message:"L\u1ed7i server"
        });

    }

});
router.put(
"/:id",
async(req,res)=>{

    await Order.findByIdAndUpdate(

        req.params.id,

        {
            status:
            "Ho\u00e0n th\u00e0nh"
        }

    );

    res.json({
        message:
        "\u0110\u00e3 c\u1eadp nh\u1eadt"
    });

});
router.get(
"/",
async(req,res)=>{

    try{

        const orders =
        await Order.find()
        .sort({
            createdAt:-1
        });

        res.json(orders);

    }catch(error){

        console.log(error);

        res.status(500).json({
            message:"Lỗi server"
        });

    }

});
router.get(
"/stats",
async(req,res)=>{

    try{

        const orders =
        await Order.find(
            activeOrdersFilter
        );

        const totalOrders =
        orders.length;

        const totalRevenue =
        orders.reduce(

            (sum,order)=>

            sum + order.total,

            0

        );

        const totalProductsSold =
        orders.reduce(

            (sum,order)=>

            sum +

            (order.totalProducts || 0),

            0

    );

        res.json({

            totalOrders,

            totalRevenue,

            totalProductsSold

});

    }catch(error){

        console.log(error);

        res.status(500).json({

            message:
            "Lỗi server"

        });

    }

});
router.get(
"/revenue-chart",
async(req,res)=>{

    try{

        const orders =
        await Order.find(
            activeOrdersFilter
        );

        const months = [
            0,0,0,0,0,0,
            0,0,0,0,0,0
        ];

        orders.forEach(order=>{

            const month =

            new Date(
                order.createdAt
            ).getMonth();

            months[month] +=
            order.total;

        });

        res.json(months);

    }catch(error){

        console.log(error);

        res.status(500).json({

            message:
            "Lỗi server"

        });

    }

});
router.get(
"/user/:userId",
async(req,res)=>{

    try{

        const orders =

        await Order.find({

            userId:
            req.params.userId

        })

        .sort({
            createdAt:-1
        });

        res.json(orders);

    }
    catch(error){

        console.log(error);

        res.status(500).json({
            message:"Lỗi server"
        });

    }

});
router.get(
"/search/:keyword",
async(req,res)=>{

    try{

    const keyword =
    req.params.keyword.trim();

    if(keyword === ""){

        return res.json([]);

    }

    const escapedKeyword =
    escapeRegex(keyword);

    const regex =
    new RegExp(
        escapedKeyword,
        "i"
    );

    const searchConditions = [

        {
            $expr:{
                $regexMatch:{
                    input:{
                        $toString:"$_id"
                    },
                    regex:escapedKeyword,
                    options:"i"
                }
            }
        },

        {
            customerName:regex
        },

        {
            phone:regex
        },

        {
            address:regex
        },

        {
            paymentMethod:regex
        },

        {
            status:regex
        }

    ];

    if(
        mongoose.Types.ObjectId.isValid(
            keyword
        )
    ){

        searchConditions.push({
            _id:keyword
        });

    }

    const numericKeyword =
    Number(keyword);

    if(!Number.isNaN(numericKeyword)){

        searchConditions.push(
            {
                total:numericKeyword
            },
            {
                totalProducts:numericKeyword
            }
        );

    }

    const orders =

    await Order.find({

        $or:searchConditions

    })
    .sort({
        createdAt:-1
    });

    res.json(orders);

    }
    catch(error){

        console.log(error);

        res.status(500).json({
            message:"L\u1ed7i server"
        });

    }

});
router.delete(
"/:id",
async(req,res)=>{

    await Order.findByIdAndDelete(
        req.params.id
    );

    res.json({
        message:"\u0110\u00e3 x\u00f3a"
    });

});
router.put(
"/edit/:id",
async(req,res)=>{

    await Order.findByIdAndUpdate(

        req.params.id,

        req.body

    );

    res.json({
        message:"\u0110\u00e3 c\u1eadp nh\u1eadt"
    });

});
router.get(
"/stats-filter",
async(req,res)=>{

    try{

        const {
            type,
            date,
            month,
            year
        } = req.query;

        let startDate;
        let endDate;

        if(type === "day"){

            startDate =
            new Date(date);

            endDate =
            new Date(date);

            endDate.setDate(
                endDate.getDate() + 1
            );

        }

        if(type === "month"){

            startDate =
            new Date(
                year,
                month - 1,
                1
            );

            endDate =
            new Date(
                year,
                month,
                1
            );

        }

        if(type === "year"){

            startDate =
            new Date(
                year,
                0,
                1
            );

            endDate =
            new Date(
                Number(year) + 1,
                0,
                1
            );

        }

        const orders =
        await Order.find({

            ...activeOrdersFilter,

            createdAt:{
                $gte:startDate,
                $lt:endDate
            }

        });

        const totalOrders =
        orders.length;

        const totalRevenue =
        orders.reduce(
            (sum,order)=>
            sum + order.total,
            0
        );

        const totalProductsSold =
        orders.reduce(
            (sum,order)=>
            sum + (order.totalProducts || 0),
            0
        );

        res.json({

            totalOrders,
            totalRevenue,
            totalProductsSold,
            orders

        });

    }
    catch(error){

        console.log(error);

        res.status(500).json({
            message:"Lỗi server"
        });

    }

});
module.exports = router;
