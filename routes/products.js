const upload =
require("../middleware/upload");
const express = require("express");

const Product =
require("../models/Product");

const Category =
require("../models/Category");

const router = express.Router();

function escapeRegex(value){
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

router.get("/", async (req, res) => {

    const products =
        await Product.find()
            .populate("categoryId");

    res.json(products);

});
router.post(
    "/",
    upload.single("image"),
    async (req,res)=>{

        try{

            const product =
            new Product({

                name:req.body.name,

                price:req.body.price,

                stock:req.body.stock,

                description:
                req.body.description,

                categoryId:
                req.body.categoryId,

                image:
                "/uploads/" +
                req.file.filename

            });

            await product.save();

            res.json({
                message:
                "Thêm sản phẩm thành công"
            });

        }catch(error){

            console.log(error);

            res.status(500).json({
                message:"Lỗi server"
            });

        }

    }
);
router.post(
    "/upload",
    upload.single("image"),
    (req, res) => {

        res.json({
            image:
            "/uploads/" +
            req.file.filename
        });

    }
);
router.delete(
"/:id",
async (req,res)=>{

    await Product.findByIdAndDelete(
        req.params.id
    );

    res.json({
        message:
        "Đã xóa"
    });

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

        const regex =
        new RegExp(
            escapeRegex(keyword),
            "i"
        );

        const categories =
        await Category.find({
            name:regex
        }).select("_id");

        const categoryIds =
        categories.map(category=>category._id);

        const searchConditions = [
            {
                name:regex
            },
            {
                description:regex
            },
            {
                categoryId:{
                    $in:categoryIds
                }
            }
        ];

        const numericKeyword =
        Number(keyword);

        if(!Number.isNaN(numericKeyword)){

            searchConditions.push(
                {
                    price:numericKeyword
                },
                {
                    stock:numericKeyword
                }
            );

        }

        const products =
        await Product.find({

            $or:searchConditions

        })
        .populate("categoryId");

        res.json(products);

    }
    catch(error){

        console.log(error);

        res.status(500).json({
            message:"Lỗi server"
        });

    }

});
router.get(
"/detail/:id",
async(req,res)=>{

    const product =

    await Product.findById(
        req.params.id
    )
    .populate("categoryId");

    res.json(product);

});
router.get(
"/category/:name",
async(req,res)=>{

    try{

        const products =

        await Product.find()

        .populate(
            "categoryId"
        );

        const filtered =

        products.filter(product=>

            product.categoryId &&
            product.categoryId.name
            .toLowerCase() ===

            req.params.name
            .toLowerCase()

        );

        res.json(filtered);

    }
    catch(error){

        console.log(error);

        res.status(500).json({
            message:"Lỗi server"
        });

    }

});
router.put(
"/:id",
upload.single("image"),
async(req,res)=>{

    try{

        const updateData = {

            name:req.body.name,

            price:req.body.price,

            stock:req.body.stock,

            description:req.body.description,

            categoryId:req.body.categoryId

        };

        if(req.file){

            updateData.image =

            "/uploads/" +

            req.file.filename;

        }

        await Product.findByIdAndUpdate(

            req.params.id,

            updateData

        );

        res.json({

            message:
            "Cập nhật thành công"

        });

    }
    catch(error){

        console.log(error);

        res.status(500).json({

            message:
            error.message

        });

    }

});
module.exports = router;
