const userId =
localStorage.getItem(
    "userId"
);

const container =
document.getElementById(
    "orders-container"
);

const CANCELED_STATUS =
"\u0110\u00e3 h\u1ee7y";

function formatMoney(value){

    return Number(value || 0)
    .toLocaleString("vi-VN") + "&#8363;";

}

function formatDate(value){

    if(!value) return "";

    return new Date(value)
    .toLocaleDateString("vi-VN");

}

function escapeHtml(value){

    return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

}

function shortOrderId(id){

    return "#" + String(id).slice(-8).toUpperCase();

}

async function loadOrders(){

    if(!userId){

        container.innerHTML = `
            <div class="empty-orders">
                <h3>B&#7841;n ch&#432;a &#273;&#259;ng nh&#7853;p</h3>
                <p>Vui l&#242;ng &#273;&#259;ng nh&#7853;p &#273;&#7875; xem &#273;&#417;n h&#224;ng.</p>
                <a href="../html/login.html">&#272;&#259;ng nh&#7853;p</a>
            </div>
        `;

        return;

    }

    const response =
    await fetch(
        "/api/orders/user/" +
        userId
    );

    const orders =
    await response.json();

    renderOrders(orders);

}

function renderOrders(orders){

    container.innerHTML = "";

    if(orders.length === 0){

        container.innerHTML = `
            <div class="empty-orders">
                <h3>Ch&#432;a c&#243; &#273;&#417;n h&#224;ng</h3>
                <p>C&#225;c &#273;&#417;n h&#224;ng b&#7841;n &#273;&#7863;t s&#7869; hi&#7875;n th&#7883; t&#7841;i &#273;&#226;y.</p>
                <a href="../html/homepage.html#products">Ti&#7871;p t&#7909;c mua h&#224;ng</a>
            </div>
        `;

        return;

    }

    orders.forEach(order=>{

        const isCanceled =
        order.status === CANCELED_STATUS;

        container.innerHTML += `

        <div class="order-card ${isCanceled ? "order-card-canceled" : ""}">

            <div class="my-order-top">
                <div>
                    <span class="order-code">${shortOrderId(order._id)}</span>

                    <h3>&#272;&#417;n h&#224;ng</h3>
                </div>

                <span class="order-status">
                    ${escapeHtml(order.status || "")}
                </span>
            </div>

            <div class="my-order-info">
                <p>
                    <strong>T&#7893;ng ti&#7873;n:</strong>
                    ${formatMoney(order.total)}
                </p>

                <p>
                    <strong>T&#7893;ng s&#7843;n ph&#7849;m:</strong>
                    ${order.totalProducts || 0}
                </p>

                <p>
                    <strong>Ng&#224;y &#273;&#7863;t:</strong>
                    ${formatDate(order.createdAt)}
                </p>
            </div>

            ${
                isCanceled
                ? ""
                : `
                    <button
                        class="cancel-order-btn"
                        onclick="cancelOrder('${order._id}')"
                    >
                        H&#7911;y &#273;&#417;n
                    </button>
                `
            }

        </div>

        `;

    });

}

async function cancelOrder(id){

    const confirmed =
    confirm(
        "Ban co chac muon huy don hang nay khong?"
    );

    if(!confirmed) return;

    const response =
    await fetch(
        "/api/orders/cancel/" + id,
        {
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                userId
            })
        }
    );

    const data =
    await response.json();

    alert(data.message || "Da huy don hang");

    loadOrders();

}

loadOrders();
