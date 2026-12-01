const categoryForm =
document.getElementById(
    "categoryForm"
);

const categoryNameInput =
document.getElementById(
    "categoryName"
);

const categoryBtn =
document.getElementById(
    "categoryBtn"
);

const categoryList =
document.getElementById(
    "categoryList"
);

let editingCategoryId = null;

async function loadCategories(){

    const response =
    await fetch(
        "/api/categories"
    );

    const categories =
    await response.json();

    renderCategories(
        categories
    );

}

function renderCategories(categories){

    categoryList.innerHTML = "";

    if(categories.length === 0){

        categoryList.innerHTML = `

            <h3>
                Chưa có danh mục nào
            </h3>

        `;

        return;

    }

    categories.forEach(category => {

        categoryList.innerHTML += `

            <div class="category-card">

                <h3>
                    ${category.name}
                </h3>

                <div class="category-actions">

                    <button
                        class="edit-btn"
                        onclick="editCategory('${category._id}', '${category.name}')"
                    >
                        Sửa
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteCategory('${category._id}')"
                    >
                        Xóa
                    </button>

                </div>

            </div>

        `;

    });

}

categoryForm.addEventListener("submit", async(e) => {

    e.preventDefault();

    const name =
    categoryNameInput.value.trim();

    if(name === ""){

        alert(
            "Vui lòng nhập tên danh mục"
        );

        return;

    }

    let url =
    "/api/categories";

    let method =
    "POST";

    if(editingCategoryId){

        url =
        "/api/categories/" + editingCategoryId;

        method =
        "PUT";

    }

    const response =
    await fetch(
        url,
        {
            method: method,

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name
            })
        }
    );

    const data =
    await response.json();

    alert(
        data.message
    );

    if(response.ok){

        editingCategoryId = null;

        categoryBtn.textContent =
        "Thêm danh mục";

        categoryForm.reset();

        loadCategories();

    }

});

function editCategory(id, name){

    editingCategoryId = id;

    categoryNameInput.value =
    name;

    categoryBtn.textContent =
    "Cập nhật danh mục";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

async function deleteCategory(id){

    const confirmDelete =
    confirm(
        "Bạn có chắc muốn xóa danh mục này không?"
    );

    if(!confirmDelete) return;

    const response =
    await fetch(
        "/api/categories/" + id,
        {
            method: "DELETE"
        }
    );

    const data =
    await response.json();

    alert(
        data.message
    );

    if(response.ok){

        loadCategories();

    }

}

async function searchCategories(){

    const keyword =
    document.getElementById(
        "searchCategory"
    ).value.trim();

    if(keyword === ""){

        loadCategories();

        return;

    }

    const response =
    await fetch(
        "/api/categories/search/" + keyword
    );

    const categories =
    await response.json();

    renderCategories(
        categories
    );

}

const searchInput =
document.getElementById(
    "searchCategory"
);

searchInput.addEventListener("keyup", function(e){

    if(e.key === "Enter"){

        searchCategories();

    }

});

loadCategories();