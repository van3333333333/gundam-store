const container =
document.getElementById(
    "users-container"
);

const searchInput =
document.getElementById(
    "searchUser"
);

let searchUserTimer = null;

function escapeHtml(value){

    return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

}

function formatDate(value){

    if(!value) return "";

    return new Date(value)
    .toLocaleDateString("vi-VN");

}

function shortUserId(id){

    return "#" + String(id).slice(-8).toUpperCase();

}

async function loadUsers(){

    const response =
    await fetch(
        "/api/auth/users"
    );

    const users =
    await response.json();

    renderUsers(users);

}

function renderUsers(users){

    container.innerHTML = "";

    if(users.length === 0){

        container.innerHTML = `
            <div class="empty-users">
                <h3>Kh&#244;ng t&#236;m th&#7845;y ng&#432;&#7901;i d&#249;ng</h3>
                <p>Th&#7917; t&#236;m theo username, email, vai tr&#242; ho&#7863;c m&#227; user.</p>
            </div>
        `;

        return;

    }

    container.innerHTML = `

        <div class="users-table-wrapper">
            <table class="users-table">
                <thead>
                    <tr>
                        <th>M&#227; user</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Vai tr&#242;</th>
                        <th>Ng&#224;y t&#7841;o</th>
                        <th>Thao t&#225;c</th>
                    </tr>
                </thead>

                <tbody>
                    ${users.map(user=>`
                        <tr>
                            <td>
                                <span class="user-code">
                                    ${shortUserId(user._id)}
                                </span>
                            </td>

                            <td>
                                <strong>${escapeHtml(user.username)}</strong>
                            </td>

                            <td>${escapeHtml(user.email)}</td>

                            <td>
                                <span class="user-role">${escapeHtml(user.role)}</span>
                            </td>

                            <td>${formatDate(user.createdAt)}</td>

                            <td>
                                <div class="user-row-actions">
                                    <select
                                        onchange="updateRole('${user._id}', this.value)"
                                    >
                                        <option
                                        value="customer"
                                        ${user.role === "customer"
                                        ? "selected" : ""}
                                        >
                                        Customer
                                        </option>

                                        <option
                                        value="staff"
                                        ${user.role === "staff"
                                        ? "selected" : ""}
                                        >
                                        Staff
                                        </option>

                                        <option
                                        value="admin"
                                        ${user.role === "admin"
                                        ? "selected" : ""}
                                        >
                                        Admin
                                        </option>
                                    </select>

                                    <button
                                        class="delete-btn"
                                        onclick="deleteUser('${user._id}')"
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

async function updateRole(id, role){

    await fetch(
        "/api/auth/users/" + id,
        {
            method:"PUT",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({
                role
            })
        }
    );

    loadUsers();

}

async function deleteUser(id){

    if(
        !confirm(
            "Ban co chac muon xoa user nay khong?"
        )
    ) return;

    await fetch(
        "/api/auth/users/" + id,
        {
            method:"DELETE"
        }
    );

    loadUsers();

}

async function searchUser(){

    const keyword =
    searchInput.value.trim();

    if(keyword === ""){

        loadUsers();

        return;

    }

    const response =
    await fetch(
        "/api/auth/search/" +
        encodeURIComponent(keyword)
    );

    const users =
    await response.json();

    renderUsers(users);

}

if(searchInput){

    searchInput.addEventListener(
        "input",
        ()=>{

            clearTimeout(searchUserTimer);

            searchUserTimer =
            setTimeout(
                searchUser,
                300
            );

        }
    );

    searchInput.addEventListener(
        "keydown",
        (e)=>{

            if(e.key === "Enter"){

                e.preventDefault();

                clearTimeout(searchUserTimer);

                searchUser();

            }

        }
    );

}

loadUsers();
