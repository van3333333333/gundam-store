const params =
new URLSearchParams(
    window.location.search
);

const categoryName =
params.get("name");

const title =
document.getElementById(
    "category-title"
);

const productGrid =
document.getElementById(
    "category-products"
);

if(categoryName){

    title.innerText =
    "Danh mục " + categoryName;

}

async function loadCategoryProducts(){

    try{

        let url = "";

            if(categoryName === "all"){

                url = "/api/products";

            }else{

                url =
                "/api/products/category/" +
                categoryName;

            }

            const response =
            await fetch(url);

        const products =
        await response.json();

        productGrid.innerHTML = "";

        if(products.length === 0){

            productGrid.innerHTML = `

            <h2>
                Chưa có sản phẩm trong danh mục này
            </h2>

            `;

            return;

        }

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

loadCategoryProducts();

document.addEventListener(
"click",
async(e)=>{

    if(
        e.target.classList.contains(
            "add-cart"
        )
    ){

        e.preventDefault();
        e.stopPropagation();

        const userId =
        localStorage.getItem(
            "userId"
        );

        const productId =
        e.target.dataset.id;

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

});