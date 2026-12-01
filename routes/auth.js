const express = require("express");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");

const User = require("../models/User");

const router = express.Router();

function escapeRegex(value){
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

router.post("/register", async (req, res) => {
    try {

        const {
            username,
            email,
            password
        } = req.body;

        const existingUser =
            await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email đã tồn tại"
            });
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user = new User({
            username,
            email,
            password: hashedPassword
        });

        await user.save();

        res.json({
            message: "Đăng ký thành công"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Lỗi server"
        });

    }
});
router.post("/login", async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Email không tồn tại"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Sai mật khẩu"
            });
        }

        req.session.user = {
            id: user._id,
            username: user.username,
            role: user.role
        };

        res.json({

            message:
            "Đăng nhập thành công",

            role:
            user.role,

            userId:
            user._id,

            username:
            user.username

        });
    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Lỗi server"
        });

    }
});
router.post(
"/logout",
(req,res)=>{

    req.session.destroy();

    res.json({

        message:
        "Đăng xuất thành công"

    });

});
router.get("/profile", (req, res) => {

    if (!req.session.user) {
        return res.status(401).json({
            message: "Chưa đăng nhập"
        });
    }

    res.json(req.session.user);

});
router.get("/logout", (req, res) => {

    req.session.destroy(() => {

        res.json({
            message: "Đăng xuất thành công"
        });

    });

});
router.get(
"/users",
async(req,res)=>{

    try{

        const users =
        await User.find()
        .select("-password");

        res.json(users);

    }catch(error){

        console.log(error);

        res.status(500).json({
            message:"Lỗi server"
        });

    }

});
router.put(
"/users/:id",
async(req,res)=>{

    try{

        const { role } =
        req.body;

        await User.findByIdAndUpdate(

            req.params.id,

            { role }

        );

        res.json({
            message:
            "Cập nhật thành công"
        });

    }catch(error){

        console.log(error);

        res.status(500).json({
            message:"Lỗi server"
        });

    }

});
router.delete(
"/users/:id",
async(req,res)=>{

    try{

        await User.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message:
            "Đã xóa user"
        });

    }catch(error){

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
                username:regex
            },

            {
                email:regex
            },

            {
                role:regex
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

        const users =

        await User.find({

            $or:searchConditions

        })
        .select("-password")
        .sort({
            createdAt:-1
        });

        res.json(users);

    }catch(error){

        console.log(error);

        res.status(500).json({
            message:"Lỗi server"
        });

    }

});
router.post(
"/forgot-password",
async(req,res)=>{

    try{

        const {
            email,
            newPassword,
            confirmPassword
        } = req.body;

        if(
            !email ||
            !newPassword ||
            !confirmPassword
        ){

            return res.status(400).json({
                message:"Vui lòng nhập đầy đủ thông tin"
            });

        }

        if(
            newPassword !== confirmPassword
        ){

            return res.status(400).json({
                message:"Mật khẩu xác nhận không khớp"
            });

        }

        const user =
        await User.findOne({
            email
        });

        if(!user){

            return res.status(400).json({
                message:"Email không tồn tại"
            });

        }

        const hashedPassword =
        await bcrypt.hash(
            newPassword,
            10
        );

        user.password =
        hashedPassword;

        await user.save();

        res.json({
            message:"Đổi mật khẩu thành công"
        });

    }catch(error){

        console.log(error);

        res.status(500).json({
            message:"Lỗi server"
        });

    }

});
module.exports = router;
