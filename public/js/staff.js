let editingProductId = null;
const productTable =
document.getElementById(
    "productTable"
);

const categorySelect =
document.getElementById(
    "category"
);

const form =
document.getElementById(
    "productForm"
);

const searchProductInput =
document.getElementById(
    "searchProduct"
);

let searchProductTimer = null;

async function loadCategories(){

    const response =
    await fetch(
        "/api/categories"
    );

    const categories =
    await response.json();

    categorySelect.innerHTML = "";

    categories.forEach(category=>{

        categorySelect.innerHTML += `

        <option value="${category._id}">
            ${category.name}
        </option>

        `;

    });

}

loadCategories();
function renderProducts(products){

    productTable.innerHTML = "";

    if(products.length === 0){

        productTable.innerHTML = `

        <tr>
            <td colspan="6" class="empty-products">
                Sản phẩm không tồn tại
            </td>
        </tr>

        `;

        return;

    }

    products.forEach(product=>{

        const categoryName =
        product.categoryId && product.categoryId.name
        ? product.categoryId.name
        : "ChÆ°a cÃ³ danh má»¥c";

        productTable.innerHTML += `

        <tr>

            <td>
                <img src="${product.image}">
            </td>

            <td>
                ${product.name}
            </td>

            <td>
                ${Number(product.price).toLocaleString("vi-VN")}&#8363;
            </td>

            <td>
                ${categoryName}
            </td>

            <td>
                ${product.stock}
            </td>

            <td>

            <button
            class="delete-btn"
            onclick="
            deleteProduct(
            '${product._id}'
            )
            ">
                Xóa
            </button>

            <button
            class="edit-btn"
            onclick="
            editProduct(
            '${product._id}'
            )
            ">
                Sửa
            </button>

            </td>

        </tr>

        `;

    });

}
async function loadProducts(){

    const response =
    await fetch(
        "/api/products"
    );

    const products =
    await response.json();

    renderProducts(products);

}

loadProducts();
form.addEventListener(
"submit",
async(e)=>{

    e.preventDefault();

if(editingProductId){

    const formData =
    new FormData();

    formData.append(
        "name",
        document.getElementById(
            "name"
        ).value
    );

    formData.append(
        "price",
        document.getElementById(
            "price"
        ).value
    );

    formData.append(
        "stock",
        document.getElementById(
            "stock"
        ).value
    );

    formData.append(
        "categoryId",
        document.getElementById(
            "category"
        ).value
    );

    formData.append(
        "description",
        document.getElementById(
            "description"
        ).value
    );

    const imageFile =

    document.getElementById(
        "image"
    ).files[0];

    if(imageFile){

        formData.append(
            "image",
            imageFile
        );

    }

    const response =

    await fetch(

        "/api/products/" +
        editingProductId,

        {

            method:"PUT",

            body:formData

        }

    );

    const data =
    await response.json();

    alert(data.message);

    editingProductId = null;

    document.querySelector(
        "#productForm button"
    ).textContent =
    "Thêm sản phẩm";

}
    else{

        const formData =
        new FormData();

        formData.append(
            "name",
            document.getElementById(
                "name"
            ).value
        );

        formData.append(
            "price",
            document.getElementById(
                "price"
            ).value
        );

        formData.append(
            "stock",
            document.getElementById(
                "stock"
            ).value
        );

        formData.append(
            "categoryId",
            document.getElementById(
                "category"
            ).value
        );

        formData.append(
            "description",
            document.getElementById(
                "description"
            ).value
        );

        formData.append(
            "image",
            document.getElementById(
                "image"
            ).files[0]
        );

        const response =

        await fetch(

            "/api/products",

            {

                method:"POST",

                body:formData

            }

        );

        const data =
        await response.json();

        alert(data.message);

    }

    form.reset();

    loadProducts();

});
async function deleteProduct(id){

    if(
        !confirm(
            "Xóa sản phẩm?"
        )
    ){
        return;
    }

    await fetch(
        "/api/products/" + id,
        {
            method:"DELETE"
        }
    );

    loadProducts();

}
async function editProduct(id){

    const response =

    await fetch(

        "/api/products/detail/"
        + id

    );

    const product =

    await response.json();

    editingProductId = id;

    document.getElementById(
        "name"
    ).value =
    product.name;

    document.getElementById(
        "price"
    ).value =
    product.price;

    document.getElementById(
        "stock"
    ).value =
    product.stock;

    document.getElementById(
        "description"
    ).value =
    product.description;

    document.getElementById(
        "category"
    ).value =
    String(
        product.categoryId._id ||
        product.categoryId
    );

    document.querySelector(
        "#productForm button"
    ).textContent =
    "Cập nhật sản phẩm";

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

}
async function searchProduct(){

    const keyword =

    searchProductInput
    .value;

    if(keyword.trim()===""){

        loadProducts();

        return;

    }

    const response =

    await fetch(

        "/api/products/search/"
        + encodeURIComponent(
            keyword.trim()
        )

    );

    const products =

    await response.json();

    renderProducts(products);

}

if(searchProductInput){

    searchProductInput.addEventListener(
        "input",
        ()=>{

            clearTimeout(searchProductTimer);

            searchProductTimer =
            setTimeout(
                searchProduct,
                300
            );

        }
    );

    searchProductInput.addEventListener(
        "keydown",
        (e)=>{

            if(e.key === "Enter"){

                e.preventDefault();

                clearTimeout(searchProductTimer);

                searchProduct();

            }

        }
    );

}
