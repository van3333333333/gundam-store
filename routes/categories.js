const express = require("express");
const router = express.Router();

const Category = require("../models/Category");
const Product = require("../models/Product");

/* LẤY TOÀN BỘ DANH MỤC */
router.get("/", async(req, res) => {

    try {

        const categories =
        await Category.find();

        res.json(categories);

    } catch(error) {

        console.log(error);

        res.status(500).json({
            message: "Lỗi server"
        });

    }

});

/* THÊM DANH MỤC */
router.post("/", async(req, res) => {

    try {

        const {
            name
        } = req.body;

        if(!name) {

            return res.status(400).json({
                message: "Vui lòng nhập tên danh mục"
            });

        }

        const existedCategory =
        await Category.findOne({
            name: {
                $regex: "^" + name + "$",
                $options: "i"
            }
        });

        if(existedCategory) {

            return res.status(400).json({
                message: "Danh mục đã tồn tại"
            });

        }

        const category =
        new Category({
            name
        });

        await category.save();

        res.json({
            message: "Thêm danh mục thành công"
        });

    } catch(error) {

        console.log(error);

        res.status(500).json({
            message: "Lỗi server"
        });

    }

});

/* TÌM KIẾM DANH MỤC */
router.get("/search/:keyword", async(req, res) => {

    try {

        const keyword =
        req.params.keyword;

        const categories =
        await Category.find({
            name: {
                $regex: keyword,
                $options: "i"
            }
        });

        res.json(categories);

    } catch(error) {

        console.log(error);

        res.status(500).json({
            message: "Lỗi server"
        });

    }

});

/* SỬA DANH MỤC */
router.put("/:id", async(req, res) => {

    try {

        const {
            name
        } = req.body;

        if(!name) {

            return res.status(400).json({
                message: "Vui lòng nhập tên danh mục"
            });

        }

        await Category.findByIdAndUpdate(
            req.params.id,
            {
                name
            }
        );

        res.json({
            message: "Cập nhật danh mục thành công"
        });

    } catch(error) {

        console.log(error);

        res.status(500).json({
            message: "Lỗi server"
        });

    }

});

/* XÓA DANH MỤC */
router.delete("/:id", async(req, res) => {

    try {

        const productUsingCategory =
        await Product.findOne({
            categoryId: req.params.id
        });

        if(productUsingCategory) {

            return res.status(400).json({
                message: "Không thể xóa vì danh mục này đang có sản phẩm"
            });

        }

        await Category.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "Xóa danh mục thành công"
        });

    } catch(error) {

        console.log(error);

        res.status(500).json({
            message: "Lỗi server"
        });

    }

});

module.exports = router;