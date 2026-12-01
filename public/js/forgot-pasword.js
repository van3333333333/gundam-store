const form =
document.getElementById(
    "forgotForm"
);

const notification =
document.getElementById(
    "notification"
);

form.addEventListener(
"submit",
async(e)=>{

    e.preventDefault();

    const email =
    document.getElementById(
        "email"
    ).value;

    const newPassword =
    document.getElementById(
        "newPassword"
    ).value;

    const confirmPassword =
    document.getElementById(
        "confirmPassword"
    ).value;

    const response =
    await fetch(
        "/api/auth/forgot-password",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({
                email,
                newPassword,
                confirmPassword
            })
        }
    );

    const data =
    await response.json();

    notification.textContent =
    data.message;

    if(response.ok){

        setTimeout(()=>{

            window.location.href =
            "../html/login.html";

        },1500);

    }

});