const form =
document.getElementById(
    "register-form"
);

const message =
document.getElementById(
    "message"
);

form.addEventListener(
"submit",
async (e)=>{

    e.preventDefault();

    const username =
    document.getElementById(
        "username"
    ).value;

    const email =
    document.getElementById(
        "email"
    ).value;

    const password =
    document.getElementById(
        "password"
    ).value;

    const response =
    await fetch(
        "/api/auth/register",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({

                username,
                email,
                password

            })
        }
    );

    const data =
    await response.json();

    message.innerText =
    data.message;

    if(response.ok){

        setTimeout(()=>{

            window.location.href =
            "/html/login.html";

        },1500);

    }

});