const form =
document.getElementById(
    "checkoutForm"
);

const bankPaymentBox =
document.getElementById(
    "bankPaymentBox"
);

const bankConfig = {
    bankId:"VCB",
    accountNo:"0123456789",
    accountName:"VKBSTUDIO"
};

function showBankPayment(data){

    const orderCode =
    "DH" + String(data.orderId || Date.now()).slice(-8);

    const amount =
    Number(data.total || 0);

    const qrUrl =
    "https://img.vietqr.io/image/" +
    bankConfig.bankId +
    "-" +
    bankConfig.accountNo +
    "-compact2.png?amount=" +
    amount +
    "&addInfo=" +
    encodeURIComponent(orderCode) +
    "&accountName=" +
    encodeURIComponent(bankConfig.accountName);

    document.getElementById(
        "bankQrImage"
    ).src = qrUrl;

    document.getElementById(
        "bankAmount"
    ).innerText =
    amount.toLocaleString("vi-VN") + "đ";

    document.getElementById(
        "bankContent"
    ).innerText =
    orderCode;

    form.hidden = true;
    bankPaymentBox.hidden = false;
}

form.addEventListener(
"submit",
async(e)=>{

    e.preventDefault();

    const userId =
    localStorage.getItem(
        "userId"
    );
    console.log("Đang gửi order");
    const paymentMethod =
    document.getElementById(
        "payment"
    ).value;

    const response =
    await fetch(
        "/api/orders/checkout",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({

                userId,

                customerName:
                document.getElementById(
                    "name"
                ).value,

                phone:
                document.getElementById(
                    "phone"
                ).value,

                address:
                document.getElementById(
                    "address"
                ).value,

                paymentMethod

            })
        }
    );

    const data =
    await response.json();
    console.log(data);

    if(paymentMethod === "BANK"){

        showBankPayment(data);
        return;

    }

    alert(
        data.message
    );
    
    window.location.href =
    "/";

});
