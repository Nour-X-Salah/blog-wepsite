const toggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");

toggle.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent closing immediately

    sidebar.classList.toggle("active");
    toggle.classList.toggle("active");
});

// close when clicking outside
document.addEventListener("click", (e) => {
    if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
        sidebar.classList.remove("active");
        toggle.classList.remove("active");
    }
});