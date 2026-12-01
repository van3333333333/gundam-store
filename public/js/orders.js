const ordersContainer =
document.getElementById(
    "orders-container"
);

const searchInput =
document.getElementById(
    "searchOrder"
);

let searchOrderTimer = null;
let currentOrders = [];
let editingOrderId = null;

const CANCELED_STATUS =
"\u0110\u00e3 h\u1ee7y";

function fixMojibake(value){

    const text =
    String(value || "");

    const hasLatin1Mojibake =
    Array.from(text).some(char=>{

        const code =
        char.charCodeAt(0);

        return code >= 0x00c0 && code <= 0x00ff;

    });

    if(!hasLatin1Mojibake){

        return text;

    }

    try{

        return decodeURIComponent(
            escape(text)
        );

    }
    catch(error){

        return text;

    }

}

function normalizeStatus(value){

    const status =
    fixMojibake(value);

    if(status.includes("h\u1ee7y")){
        return CANCELED_STATUS;
    }

    if(status.includes("giao")){
        return "\u0110ang giao";
    }

    if(status.includes("Ho\u00e0n") || status.includes("th\u00e0nh")){
        return "Ho\u00e0n th\u00e0nh";
    }

    if(status.includes("x\u1eed") || status.includes("l\u00fd")){
        return "\u0110ang x\u1eed l\u00fd";
    }

    return status;

}

function formatMoney(value){

    return Number(value || 0)
    .toLocaleString("vi-VN") + "&#8363;";

}

function formatDate(value){

    if(!value) return "";

    return new Date(value)
    .toLocaleDateString("vi-VN");

}

function shortOrderId(id){

    return "#" + String(id).slice(-8).toUpperCase();

}

function findCurrentOrder(id){

    return currentOrders.find(order=>order._id === id);

}

function escapeHtml(value){

    return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

}

async function loadOrders(){

    try{

        const response =
        await fetch(
            "/api/orders"
        );

        const orders =
        await response.json();

        renderOrders(
            orders
        );

    }catch(error){

        console.log(
            error
        );

    }

}

function renderOrders(orders){

    currentOrders = orders;

    ordersContainer.innerHTML = "";

    if(orders.length === 0){

        ordersContainer.innerHTML = `

            <div class="empty-orders">
                <h3>Kh&#244;ng c&#243; &#273;&#417;n h&#224;ng n&#224;o</h3>
            </div>

        `;

        return;

    }

    ordersContainer.innerHTML = `

        <div class="orders-table-wrapper">
            <table class="orders-table">
                <thead>
                    <tr>
                        <th>M&#227; &#273;&#417;n</th>
                        <th>Kh&#225;ch h&#224;ng</th>
                        <th>S&#272;T</th>
                        <th>T&#7893;ng ti&#7873;n</th>
                        <th>Tr&#7841;ng th&#225;i</th>
                        <th>Ng&#224;y t&#7841;o</th>
                        <th>Thao t&#225;c</th>
                    </tr>
                </thead>

                <tbody>
                    ${orders.map(order=>`
                        ${order.normalizedStatus = normalizeStatus(order.status), ""}
                        <tr onclick="openOrderDetail('${order._id}')">
                            <td>
                                <span class="order-code">
                                    ${shortOrderId(order._id)}
                                </span>
                            </td>

                            <td>${escapeHtml(order.customerName || "")}</td>

                            <td>${escapeHtml(order.phone || "")}</td>

                            <td class="order-total">
                                ${formatMoney(order.total)}
                            </td>

                            <td>
                                <span class="order-status ${order.normalizedStatus === CANCELED_STATUS ? "order-status-canceled" : ""}">
                                    ${escapeHtml(order.normalizedStatus || "")}
                                </span>
                            </td>

                            <td>${formatDate(order.createdAt)}</td>

                            <td>
                                <div class="order-row-actions">
                                    <button
                                        class="detail-btn"
                                        onclick="event.stopPropagation(); openOrderDetail('${order._id}')"
                                    >
                                        Xem
                                    </button>

                                    <button
                                        class="edit-btn"
                                        onclick="event.stopPropagation(); openEditFormById('${order._id}')"
                                    >
                                        S&#7917;a
                                    </button>

                                    <button
                                        class="delete-btn"
                                        onclick="event.stopPropagation(); deleteOrder('${order._id}')"
                                    >
                                        X&#243;a
                                    </button>
                                </div>
                            </td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>

    `;

}

function openOrderDetail(id){

    const order =
    findCurrentOrder(id);

    if(!order) return;

    document.getElementById(
        "orderDetailBody"
    ).innerHTML = `

        <div class="order-detail-grid">
            <div>
                <strong>M&#227; &#273;&#417;n</strong>
                <span>${escapeHtml(order._id)}</span>
            </div>

            <div>
                <strong>Kh&#225;ch h&#224;ng</strong>
                <span>${escapeHtml(order.customerName || "")}</span>
            </div>

            <div>
                <strong>S&#7889; &#273;i&#7879;n tho&#7841;i</strong>
                <span>${escapeHtml(order.phone || "")}</span>
            </div>

            <div>
                <strong>Tr&#7841;ng th&#225;i</strong>
                <span>${escapeHtml(normalizeStatus(order.status) || "")}</span>
            </div>

            <div>
                <strong>Thanh to&#225;n</strong>
                <span>${escapeHtml(order.paymentMethod || "")}</span>
            </div>

            <div>
                <strong>T&#7893;ng s&#7843;n ph&#7849;m</strong>
                <span>${order.totalProducts || 0}</span>
            </div>

            <div>
                <strong>T&#7893;ng ti&#7873;n</strong>
                <span>${formatMoney(order.total)}</span>
            </div>

            <div>
                <strong>Ng&#224;y t&#7841;o</strong>
                <span>${formatDate(order.createdAt)}</span>
            </div>

            <div class="full">
                <strong>&#272;&#7883;a ch&#7881;</strong>
                <span>${escapeHtml(order.address || "")}</span>
            </div>
        </div>

        <div class="order-detail-actions">
            <button
                class="edit-btn"
                onclick="openEditFormById('${order._id}')"
            >
                S&#7917;a
            </button>

            <button
                class="delete-btn"
                onclick="deleteOrder('${order._id}')"
            >
                X&#243;a
            </button>
        </div>

    `;

    document.getElementById(
        "detailModal"
    ).style.display = "flex";

}

function closeDetailModal(){

    document.getElementById(
        "detailModal"
    ).style.display = "none";

}

async function searchOrder(){

    const keyword =
    searchInput.value.trim();

    if(keyword === ""){

        loadOrders();

        return;

    }

    try{

        const response =
        await fetch(
            "/api/orders/search/" +
            encodeURIComponent(keyword)
        );

        const orders =
        await response.json();

        renderOrders(
            orders
        );

    }catch(error){

        console.log(
            error
        );

    }

}

async function deleteOrder(id){

    const confirmDelete =
    confirm(
        "Ban co chac muon xoa don hang nay khong?"
    );

    if(!confirmDelete) return;

    await fetch(
        "/api/orders/" + id,
        {
            method:"DELETE"
        }
    );

    closeDetailModal();

    loadOrders();

}

function openEditFormById(id){

    const order =
    findCurrentOrder(id);

    if(!order) return;

    openEditForm(
        order._id,
        order.customerName || "",
        order.phone || "",
        order.address || "",
        order.paymentMethod || "",
        normalizeStatus(order.status) || ""
    );

}

function openEditForm(
    id,
    customerName,
    phone,
    address,
    paymentMethod,
    status
){

    editingOrderId = id;

    document.getElementById(
        "editName"
    ).value = customerName;

    document.getElementById(
        "editPhone"
    ).value = phone;

    document.getElementById(
        "editAddress"
    ).value = address;

    document.getElementById(
        "editPayment"
    ).value = paymentMethod;

    document.getElementById(
        "editStatus"
    ).value = status;

    document.getElementById(
        "editModal"
    ).style.display = "flex";

}

function closeEditForm(){

    document.getElementById(
        "editModal"
    ).style.display = "none";

}

async function saveOrder(){

    const updatedOrder = {

        customerName:
        document.getElementById(
            "editName"
        ).value,

        phone:
        document.getElementById(
            "editPhone"
        ).value,

        address:
        document.getElementById(
            "editAddress"
        ).value,

        paymentMethod:
        document.getElementById(
            "editPayment"
        ).value,

        status:
        document.getElementById(
            "editStatus"
        ).value

    };

    await fetch(
        "/api/orders/edit/" + editingOrderId,
        {
            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(
                updatedOrder
            )
        }
    );

    closeEditForm();
    closeDetailModal();

    loadOrders();

}

if(searchInput){

    searchInput.addEventListener(
        "input",
        ()=>{

            clearTimeout(searchOrderTimer);

            searchOrderTimer =
            setTimeout(
                searchOrder,
                300
            );

        }
    );

    searchInput.addEventListener(
        "keydown",
        (e)=>{

            if(e.key === "Enter"){

                e.preventDefault();

                clearTimeout(searchOrderTimer);

                searchOrder();

            }

        }
    );

}

loadOrders();
