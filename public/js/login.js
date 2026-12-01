const loginForm = document.getElementById("login-form");
const notification = document.getElementById("notification");

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    try {

        const response = await fetch(
            "/api/auth/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data = await response.json();
console.log(data);
        notification.textContent =
            data.message;

        notification.classList.add("show");

        if (response.ok) {

    localStorage.setItem(
        "userId",
        data.userId
    );

    localStorage.setItem(
        "role",
        data.role
    );

    setTimeout(() => {

        if (data.role === "admin") {

            window.location.href =
                "/html/admin.html";

        } else if (
            data.role === "staff"
        ) {

            window.location.href =
                "/html/staff.html";

        } else {

            window.location.href =
                "/";

        }

    }, 1500);

}

    } catch (error) {

        notification.textContent =
            "Không thể kết nối server";

        notification.classList.add("show");

        console.log(error);

    }

});
