async function loadSharedCategories() {
    const categoryMenus = document.querySelectorAll(
        "[data-category-menu]"
    );

    const categoryGrids = document.querySelectorAll(
        "[data-category-grid]"
    );

    const categoryTabs = document.querySelectorAll(
        "[data-category-tabs]"
    );

    const categoryCounters = document.querySelectorAll(
        "[data-category-count]"
    );

    if(
        categoryMenus.length === 0 &&
        categoryGrids.length === 0 &&
        categoryTabs.length === 0
    ){
        return;
    }

    try{
        const response =
        await fetch("/api/categories");

        const categories =
        await response.json();

        const categoryUrl = (name) =>
            "../html/category.html?name=" +
            encodeURIComponent(name);

        categoryCounters.forEach(counter => {
            counter.textContent = categories.length;
        });

        categoryMenus.forEach(menu => {
            menu.innerHTML = `
                <a href="../html/category.html?name=all">Tất cả</a>
            `;

            categories.forEach(category => {
                menu.innerHTML += `
                    <a href="${categoryUrl(category.name)}">
                        ${category.name}
                    </a>
                `;
            });
        });

        categoryGrids.forEach(grid => {
            grid.innerHTML = "";

            categories.forEach(category => {
                grid.innerHTML += `
                    <a
                        href="${categoryUrl(category.name)}"
                        class="category-item"
                    >
                        ${category.name}
                    </a>
                `;
            });
        });

        const currentCategory =
        new URLSearchParams(
            window.location.search
        ).get("name");

        categoryTabs.forEach(tabs => {
            tabs.innerHTML = `
                <a
                    href="../html/category.html?name=all"
                    class="${currentCategory === "all" ? "active" : ""}"
                >
                    Tất cả
                </a>
            `;

            categories.forEach(category => {
                const isActive =
                currentCategory &&
                currentCategory.toLowerCase() ===
                category.name.toLowerCase();

                tabs.innerHTML += `
                    <a
                        href="${categoryUrl(category.name)}"
                        class="${isActive ? "active" : ""}"
                    >
                        ${category.name}
                    </a>
                `;
            });
        });

    }catch(error){
        console.log(error);
    }
}

loadSharedCategories();
