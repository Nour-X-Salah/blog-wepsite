document.addEventListener("DOMContentLoaded", () => {

    /***********************
     * GET BLOG ID
     ***********************/
    const params = new URLSearchParams(window.location.search);
    const blogId = params.get("id");

    if (!blogId) {
        alert("No blog ID found");
        return;
    }

    /***********************
     * ELEMENTS
     ***********************/
    const title = document.getElementById("blog-title");
    const meta = document.getElementById("blog-meta");
    const image = document.getElementById("blog-image");
    const content = document.getElementById("blog-content");

    /***********************
     * FETCH BLOG
     ***********************/
    fetch(`http://localhost/api/blog/read-one.php?id=${blogId}`)
        .then(res => res.json())
        .then(blog => {

            title.textContent = blog.title;

            meta.textContent = `${blog.category} • ${formatDate(blog.created_at)}`;

            image.src = blog.image.includes("/")
                ? blog.image
                : "../images/" + blog.image;

            content.textContent = blog.content;

        })
        .catch(err => {
            console.error(err);
            alert("Failed to load blog");
        });

    /***********************
     * FORMAT DATE
     ***********************/
    function formatDate(dateString) {
        if (!dateString) return "";
        const date = new Date(dateString);
        return date.toLocaleDateString();
    }

});