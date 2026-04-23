const members = document.querySelectorAll(".member");

// open / toggle on click
members.forEach(member => {
    member.addEventListener("click", function(e){
        e.stopPropagation(); // prevent closing immediately

        // close others
        members.forEach(m => {
            if(m !== member){
                m.classList.remove("active");
            }
        });

        // toggle current
        member.classList.toggle("active");
    });
});

// click anywhere else → close all
document.addEventListener("click", () => {
    members.forEach(member => {
        member.classList.remove("active");
    });
});