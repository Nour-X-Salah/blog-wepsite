const radios = document.querySelectorAll('input[name="category"]');
const customInput = document.getElementById("custom-category-input");

radios.forEach(radio => {
    radio.addEventListener("change", () => {
        if (radio.value === "other" && radio.checked) {
            customInput.style.display = "block";
        } else {
            customInput.style.display = "none";
        }
    });
});




const fileInput = document.getElementById("blog-image");
const fileName = document.getElementById("file-name");
const preview = document.getElementById("image-preview");

fileInput.addEventListener("change", function(){
    const file = this.files[0];

    if(file){
        fileName.textContent = file.name;

        // preview image
        const reader = new FileReader();
        reader.onload = function(e){
            preview.src = e.target.result;
            preview.style.display = "block";
        }
        reader.readAsDataURL(file);
    } else {
        fileName.textContent = "No file selected";
        preview.style.display = "none";
    }
});