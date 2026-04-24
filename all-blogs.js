document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("blogs-container");

    if (!container) return; // safety (no crash on other pages)

    // 🔥 CHANGE THIS to your real backend URL
    const API_URL = "http://localhost/api/blogs.php";

    fetch(API_URL)
        .then(response => response.json())
        .then(data => {

            container.innerHTML = "";

            // if no blogs
            if (!data || data.length === 0) {
                container.innerHTML = "<p style='color:white;'>No blogs available.</p>";
                return;
            }

            data.forEach(blog => {

                // handle image path safely
                const imagePath = blog.image.includes("/")
                    ? blog.image
                    : "images/" + blog.image;

                container.innerHTML += `
                    <div class="blog-card">

                        <img src="${imagePath}" alt="blog image">

                        <div class="blog-content">
                            <h3>${blog.title}</h3>

                            <p class="meta">
                                ${blog.category} • ${formatDate(blog.created_at)}
                            </p>

                            <a href="additional/blog-details.html?id=${blog.id}" class="details-btn">
                                Details
                            </a>
                        </div>

                    </div>
                `;
            });

        })
        .catch(error => {
            console.error("Error fetching blogs:", error);
            container.innerHTML = "<p style='color:white;'>Error loading blogs.</p>";
        });


    /***********************
     * FORMAT DATE
     ***********************/
    function formatDate(dateString) {
        if (!dateString) return "";

        const date = new Date(dateString);
        return date.toLocaleDateString(); // nice format
    }

});