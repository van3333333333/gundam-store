const productGrid =
document.getElementById(
    "product-grid"
);
const newProductsGrid =
document.getElementById(
    "new-products"
);
async function loadProducts(){

    if(!productGrid) return;

    try{

        const response =
        await fetch(
            "/api/products"
        );

        const products =
        await response.json();
        renderNewProducts(products);
        productGrid.innerHTML = "";

        products.forEach(product=>{

            productGrid.innerHTML += `

            <a
                href="../html/product.html?id=${product._id}"
                class="product-link"
            >

                <div class="product-card">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                    <div class="product-info">

                        <h3>
                            ${product.name}
                        </h3>

                        <p>
                            ${Number(product.price)
                            .toLocaleString("vi-VN")}₫
                        </p>

                        <button
                            class="add-cart"
                            data-id="${product._id}"
                            data-name="${product.name}"
                        >
                            Thêm vào giỏ
                        </button>

                    </div>

                </div>

            </a>

            `;

        });

    }catch(error){

        console.log(error);

    }

}

loadProducts();

document.addEventListener(
"click",
async(e)=>{

    if(
        e.target.classList.contains(
            "add-cart"
        )
    ){

        e.preventDefault();

        const productId =
            e.target.dataset.id;

            const userId =
            localStorage.getItem(
                "userId"
            );

            console.log(
                "productId =",
                productId
            );

            console.log(
                "userId =",
                userId
            );

        if(!userId){

            alert(
                "Vui lòng đăng nhập"
            );

            return;
        }

const response =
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
            productId

        })
    }
);

const data =
await response.json();

const notification =
document.getElementById(
    "notification"
);

if(notification){

    notification.textContent =
    data.message;

    notification.classList.add(
        "show"
    );

    setTimeout(()=>{

        notification.classList.remove(
            "show"
        );

    },2000);

}

    }

});
const userArea =
document.getElementById(
    "user-area"
);

const userId =
localStorage.getItem(
    "userId"
);

const role =
localStorage.getItem(
    "role"
);

if(userId){

    let html = `


    `;

    if(role === "admin"){

        html += `

        <a href="/admin">
            Admin
        </a>

        `;

    }

    if(
        role === "staff"
    ){

        html += `

        <a
        href="/staff"
        >
            staff
        </a>

        `;

    }

    html += `

        <button
        id="logoutBtn"
        >
            Logout
        </button>

    `;

    html += `

    <a
    href="/html/my-orders.html"
    >

    Đơn hàng của tôi

    </a>

    `;

    userArea.innerHTML =
    html;
}
document.addEventListener(
"click",
async (e)=>{

    if(
        e.target.id ===
        "logoutBtn"
    ){

        await fetch(
            "/api/auth/logout",
            {
                method:"POST"
            }
        );

        localStorage.clear();

        location.href="/";

    }

});

async function loadCategory(
    category
){

    const response =

    await fetch(

        "/api/products/category/"
        + category

    );

    const products =

    await response.json();

    productGrid.innerHTML = "";

    products.forEach(product=>{

        productGrid.innerHTML += `

        <a
            href="../html/product.html?id=${product._id}"
            class="product-link"
        >

            <div class="product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="product-info">

                    <h3>
                        ${product.name}
                    </h3>

                    <p>

                        ${Number(product.price)
                        .toLocaleString("vi-VN")}₫

                    </p>

                </div>

            </div>

        </a>

        `;

    });

}
function renderNewProducts(products){

    if(!newProductsGrid) return;

    const newestProducts =
    products
    .slice()
    .reverse()
    .slice(0,5);

    newProductsGrid.innerHTML = "";

    newestProducts.forEach(product=>{

        newProductsGrid.innerHTML += `

        <a
            href="../html/product.html?id=${product._id}"
            class="product-link"
        >

            <div class="product-card new-product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="product-info">

                    <h3>
                        ${product.name}
                    </h3>

                    <p>
                        ${Number(product.price)
                        .toLocaleString("vi-VN")}₫
                    </p>

                    <button
                        class="add-cart"
                        data-id="${product._id}"
                        data-name="${product.name}"
                    >
                        Thêm vào giỏ
                    </button>

                </div>

            </div>

        </a>

        `;

    });

}
const inputSearch =
document.getElementById(
    "search-input"
);

const resultBox =
document.getElementById(
    "search-result-box"
);

if(inputSearch && resultBox){

    resultBox.style.position = "absolute";
    resultBox.style.top = "110%";
    resultBox.style.right = "0";
    resultBox.style.width = "360px";
    resultBox.style.background = "white";
    resultBox.style.borderRadius = "16px";
    resultBox.style.boxShadow = "0 10px 30px rgba(0,0,0,.18)";
    resultBox.style.zIndex = "999999";
    resultBox.style.display = "none";
    resultBox.style.padding = "10px";
    resultBox.style.maxHeight = "400px";
    resultBox.style.overflowY = "auto";

    inputSearch.addEventListener(
        "input",
        async()=>{

            const keyword =
            inputSearch.value.trim();

            if(keyword === ""){

                resultBox.innerHTML = "";
                resultBox.style.display = "none";
                return;

            }

            const response =
            await fetch(
                "/api/products/search/" + keyword
            );

            const products =
            await response.json();

            resultBox.innerHTML = "";

            if(products.length === 0){

                resultBox.innerHTML = `
                    <div style="padding:15px;text-align:center;color:#777;">
                        Không tìm thấy sản phẩm
                    </div>
                `;

                resultBox.style.display = "block";
                return;

            }

            products.forEach(product => {

            const item = document.createElement("div");

            item.className = "search-result-item";

            item.innerHTML = `

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="search-result-info">

                    <h4>
                        ${product.name}
                    </h4>

                    <p>
                        ${Number(product.price).toLocaleString("vi-VN")}₫
                    </p>

                </div>

                <div class="search-result-arrow">
                    <i class="fa-solid fa-arrow-right"></i>
                </div>

            `;

            item.addEventListener("click", () => {

                window.location.href =
                "../html/product.html?id=" + product._id;

            });

            resultBox.appendChild(item);

});

            resultBox.style.display = "block";

        }
    );

    document.addEventListener(
        "click",
        (e)=>{

            if(
                !inputSearch.contains(e.target) &&
                !resultBox.contains(e.target)
            ){

                resultBox.style.display = "none";

            }

        }
    );

}
