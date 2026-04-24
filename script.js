document.addEventListener("DOMContentLoaded", () => {

    /***********************
     * NAVBAR
     ***********************/
    const toggle = document.querySelector(".menu-toggle");
    const sidebar = document.querySelector(".sidebar");

    if (toggle && sidebar) {
        toggle.addEventListener("click", (e) => {
            e.stopPropagation();
            sidebar.classList.toggle("active");
            toggle.classList.toggle("active");
        });

        document.addEventListener("click", (e) => {
            if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
                sidebar.classList.remove("active");
                toggle.classList.remove("active");
            }
        });
    }

    /***********************
     * USERNAME DISPLAY
     ***********************/
    const username = localStorage.getItem("username");
    const userSpan = document.getElementById("username");

    if (userSpan) {
        userSpan.textContent = username ? username : "Guest";
    }

    /***********************
     * PAGE PROTECTION
     ***********************/
    const protectedPages = [
        "home.html",
        "all-blogs.html",
        "my-blogs.html",
        "insert-blog.html",
        "about.html",
        "blog-details.html",
        "edit-blog.html"
    ];

    const currentPage = window.location.pathname.split("/").pop();
    const isLoggedIn = localStorage.getItem("user_id");

    if (protectedPages.includes(currentPage) && !isLoggedIn) {
        window.location.href = "login.html";
    }

});