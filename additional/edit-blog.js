document.addEventListener("DOMContentLoaded", () => {

    /***********************
     * GET BLOG ID FROM URL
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
    const titleInput = document.getElementById("edit-title");
    const urlInput = document.getElementById("edit-url");
    const contentInput = document.getElementById("edit-content");
    const customCategoryInput = document.getElementById("edit-custom-category");
    const categoryRadios = document.querySelectorAll("input[name='category']");
    const customRadio = document.getElementById("edit-custom-radio");

    const imageInput = document.getElementById("edit-image");
    const preview = document.getElementById("image-preview");
    const fileName = document.getElementById("file-name");

    const form = document.getElementById("edit-blog-form");
    const deleteBtn = document.querySelector(".delete-btn");

    /***********************
     * FETCH BLOG DATA
     ***********************/
    fetch(`http://localhost/api/blog/read-one.php?id=${blogId}`)
        .then(res => res.json())
        .then(blog => {

            // fill inputs
            titleInput.value = blog.title;
            urlInput.value = blog.source || "";
            contentInput.value = blog.content;

            // category handling
            let matched = false;

            categoryRadios.forEach(radio => {
                if (radio.value === blog.category) {
                    radio.checked = true;
                    matched = true;
                }
            });

            // if not standard → custom
            if (!matched) {
                customRadio.checked = true;
                customCategoryInput.style.display = "block";
                customCategoryInput.value = blog.category;
            }

            // image preview
            if (blog.image) {
               preview.src = blog.image && blog.image.includes("/")
    ? blog.image
    : blog.image
        ? "../images/" + blog.image
        : "";
                preview.style.display = "block";
            }

        })
        .catch(err => {
            console.error(err);
            alert("Failed to load blog");
        });

    /***********************
     * SHOW CUSTOM CATEGORY
     ***********************/
    categoryRadios.forEach(radio => {
        radio.addEventListener("change", () => {
            if (radio.value === "other") {
                customCategoryInput.style.display = "block";
            } else {
                customCategoryInput.style.display = "none";
            }
        });
    });

    /***********************
     * IMAGE PREVIEW
     ***********************/
    imageInput.addEventListener("change", () => {

        const file = imageInput.files[0];

        if (!file) return;

        fileName.textContent = file.name;


        preview.style.display = "none";
        
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.src = e.target.result;
            preview.style.display = "block";
        };

        reader.readAsDataURL(file);
    });

    /***********************
     * UPDATE BLOG
     ***********************/
    form.addEventListener("submit", (e) => {
        e.preventDefault();

       const selected = document.querySelector("input[name='category']:checked");
if (!selected) {
    alert("Please select a category");
    return;
}

let category = selected.value;
        if (category === "other") {
            category = customCategoryInput.value.trim();
        }

        const formData = new FormData();
        formData.append("id", blogId);
        formData.append("title", titleInput.value);
        formData.append("source", urlInput.value);
        formData.append("content", contentInput.value);
        formData.append("category", category);

        if (imageInput.files[0]) {
            formData.append("image", imageInput.files[0]);
        }

        fetch("http://localhost/api/blog/update.php", {
            method: "POST",
            body: formData
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert("Blog updated successfully");
                window.location.href = "../my-blogs.html";
            } else {
                alert(data.message || "Update failed");
            }
        })
        .catch(err => {
            console.error(err);
            alert("Error updating blog");
        });

    });

    /***********************
     * DELETE BLOG
     ***********************/
    deleteBtn.addEventListener("click", () => {

        const confirmDelete = confirm("Are you sure you want to delete this blog?");
        if (!confirmDelete) return;

        fetch("http://localhost/api/blog/delete.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id: blogId })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert("Blog deleted");
                window.location.href = "../my-blogs.html";
            } else {
                alert("Delete failed");
            }
        })
        .catch(err => {
            console.error(err);
            alert("Error deleting blog");
        });

    });

});