const {

    isAdmin,
    isStaff

} = require(
    "./middleware/authMiddleware"
);
const categoryRoutes =
require("./routes/categories");
const cartRoutes =
require("./routes/cart");
const orderRoutes =
require("./routes/orders");

const productRoutes =
require("./routes/products");
const express = require("express");
const session = require("express-session");
const path = require("path");

const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");

const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
    session({
        secret: process.env.SESSION_SECRET || require("crypto").randomBytes(32).toString("hex"),
        resave: false,
        saveUninitialized: false
    })
);

app.use("/api/auth", authRoutes);
app.use(
    "/api/categories",
    categoryRoutes
);

app.use(
    "/api/products",
    productRoutes
);

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "public", "html", "homepage.html")
    );
});
app.get(
"/admin",

isAdmin,

(req,res)=>{

    res.sendFile(

        path.join(

            __dirname,

            "public",

            "html",

            "admin.html"

        )

    );

});
app.get(
"/staff",

isStaff,

(req,res)=>{

    res.sendFile(

        path.join(

            __dirname,

            "public",

            "html",

            "orders.html"

        )

    );

});
app.use(
    "/api/cart",
    cartRoutes
);
app.use(
    "/api/orders",
    orderRoutes
);

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
app.use("/api/categories", categoryRoutes);
