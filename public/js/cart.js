const container = document.getElementById("cart-container");
const totalText = document.getElementById("total");

const userId = localStorage.getItem("userId");

console.log("userId =", userId);

if (!userId) {
    container.innerHTML = `
        <h3>Vui lòng đăng nhập để xem giỏ hàng</h3>
    `;

    totalText.innerHTML = "Tổng tiền: 0₫";
} else {
    loadCart();
}

async function loadCart() {

    try {

        const response = await fetch(
            "/api/cart/" + userId
        );

        const items = await response.json();

        console.log("Cart Items:", items);

        container.innerHTML = "";

        let total = 0;

        if (!items || items.length === 0) {

            container.innerHTML = `
                <h3>Giỏ hàng trống</h3>
            `;

            totalText.innerHTML =
                "Tổng tiền: 0₫";

            return;
        }

        items.forEach(item => {

            if (!item.productId) {
                console.log(
                    "productId null:",
                    item
                );
                return;
            }

            const product =
                item.productId;

            const subtotal =
                product.price *
                item.quantity;

            total += subtotal;

            container.innerHTML += `

                <div class="cart-item">

                    <img
                        src="${product.image}"
                        width="100"
                        onerror="this.src='../images/no-image.png'"
                    >

                    <h3>${product.name}</h3>

                    <p>
                        Giá:
                        ${Number(product.price)
                            .toLocaleString("vi-VN")}₫
                    </p>

                    <div class="quantity-box">

                        <button
                            onclick="
                            updateQuantity(
                            '${item._id}',
                            ${item.quantity - 1}
                            )
                            "
                        >
                            -
                        </button>

                        <span>
                            ${item.quantity}
                        </span>

                        <button
                            onclick="
                            updateQuantity(
                            '${item._id}',
                            ${item.quantity + 1}
                            )
                            "
                        >
                            +
                        </button>

                    </div>

                    <p>
                        Thành tiền:
                        ${Number(subtotal)
                            .toLocaleString("vi-VN")}₫
                    </p>

                    <button
                        onclick="removeItem('${item._id}')"
                    >
                        Xóa
                    </button>

                </div>

                <hr>

            `;
        });

        totalText.innerHTML =
            "Tổng tiền: " +
            Number(total)
                .toLocaleString("vi-VN") +
            "₫";

    }
    catch (error) {

        console.log(
            "Cart Error:",
            error
        );

    }
}

async function removeItem(id) {

    try {

        await fetch(
            "/api/cart/" + id,
            {
                method: "DELETE"
            }
        );

        loadCart();

    }
    catch (error) {

        console.log(error);

    }
}
async function updateQuantity(
    id,
    quantity
){

    await fetch(

        "/api/cart/" + id,

        {
            method:"PUT",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({
                quantity
            })
        }

    );

    loadCart();

}