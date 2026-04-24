const container = document.getElementById("my-blogs-container");

const myBlogs = [
    { id:1, title:"My AI Blog", category:"AI", created_at:"2026-04-23" },
    { id:2, title:"My Network Blog", category:"Networks", created_at:"2026-04-20" }
];

myBlogs.forEach(blog => {
    container.innerHTML += `
        <div class="my-blog-card">

            <div class="blog-info">
                <h3>${blog.title}</h3>
                <p>${blog.category} • ${blog.created_at}</p>
            </div>

            <div class="blog-actions">
                <a href="additional/blog-details.html?id=${blog.id}" class="btn details">Details</a>
                <a href="additional/edit-blog.html?id=${blog.id}" class="btn edit">Edit</a>
                <button class="btn delete" onclick="deleteBlog(${blog.id})">Delete</button>
            </div>

        </div>
    `;
});
document.addEventListener("click", function(e){

    if(e.target.classList.contains("delete")){

        const blogId = e.target.getAttribute("data-id");

        const confirmDelete = confirm("Are you sure you want to delete this blog?");
        if(!confirmDelete) return;

        // remove from UI
        e.target.closest(".my-blog-card").remove();

        console.log("Deleted blog:", blogId);

        // backend later here
    }

});