const express = require("express");

const Cart =
require("../models/Cart");

const router =
express.Router();
router.post(
"/add",
async(req,res)=>{

    try{

        const {

            userId,
            productId

        } = req.body;

        let cartItem =
        await Cart.findOne({

            userId,
            productId

        });

        if(cartItem){

            cartItem.quantity++;

            await cartItem.save();

        }else{

            cartItem =
            new Cart({

                userId,
                productId,
                quantity:1

            });

            await cartItem.save();

        }

        res.json({

            message:
            "Đã thêm vào giỏ"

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
"/:userId",
async(req,res)=>{

    const items =

    await Cart.find({

        userId:
        req.params.userId

    })

    .populate(
        "productId"
    );

    res.json(items);

});
router.delete(
"/:id",
async(req,res)=>{

    await Cart.findByIdAndDelete(
        req.params.id
    );

    res.json({
        message:"Đã xóa"
    });

});
router.put(
"/:id",
async(req,res)=>{

    try{

        const {
            quantity
        } = req.body;

        if(quantity <= 0){

            await Cart.findByIdAndDelete(
                req.params.id
            );

            return res.json({
                message:"Đã xóa sản phẩm khỏi giỏ"
            });

        }

        await Cart.findByIdAndUpdate(

            req.params.id,

            {
                quantity
            }

        );

        res.json({
            message:"Đã cập nhật số lượng"
        });

    }catch(error){

        console.log(error);

        res.status(500).json({
            message:"Lỗi server"
        });

    }

});
module.exports = router;