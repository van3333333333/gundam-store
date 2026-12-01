const params =
new URLSearchParams(
    window.location.search
);

const id =
params.get("id");

let currentProduct = null;

async function loadProduct(){

    const response =
    await fetch(
        "/api/products/detail/" + id
    );

    const product =
    await response.json();

    currentProduct = product;

    document.getElementById(
        "name"
    ).innerText =
    product.name;

    document.getElementById(
        "price"
    ).innerText =
    Number(product.price)
    .toLocaleString("vi-VN") + "₫";

    document.getElementById(
        "image"
    ).src =
    product.image;

    document.getElementById(
        "description"
    ).innerText =
    product.description;

    document.getElementById(
        "stock"
    ).innerText =
    product.stock;

    loadSuggestProducts();

}

async function loadSuggestProducts(){

    const response =
    await fetch(
        "/api/products"
    );

    const products =
    await response.json();

    const suggestProducts =
    products
    .filter(product=> product._id !== id)
    .slice(0,4);

    const suggestBox =
    document.getElementById(
        "suggest-products"
    );

    suggestBox.innerHTML = "";

    suggestProducts.forEach(product=>{

        suggestBox.innerHTML += `

        <a
            href="../html/product.html?id=${product._id}"
            class="suggest-card"
        >

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <h3>
                ${product.name}
            </h3>

            <p>
                ${Number(product.price)
                .toLocaleString("vi-VN")}₫
            </p>

        </a>

        `;

    });

}

document.addEventListener(
"click",
async(e)=>{

    if(e.target.id === "addCartBtn"){

        const userId =
        localStorage.getItem(
            "userId"
        );

        if(!userId){

            alert(
                "Vui lòng đăng nhập để thêm vào giỏ hàng"
            );

            return;

        }

        await fetch(
            "/api/cart/add",
            {
                method:"POST",

                headers:{
                    "Content-Type":
                    "application/json"
                },

                body:JSON.stringify({

                    userId,
                    productId:id

                })
            }
        );

        alert(
            "Đã thêm vào giỏ hàng"
        );

    }

});

loadProduct();