const eyes = document.querySelector(".eyes");
const circle = document.querySelector(".girl-circle");

document.addEventListener("mousemove", (e) => {
    const rect = circle.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    const maxMove = 8;

    const moveX = Math.max(-maxMove, Math.min(maxMove, dx * 0.02));
    const moveY = Math.max(-maxMove, Math.min(maxMove, dy * 0.02));

    eyes.style.transform = `translate(${moveX}px, ${moveY}px)`;
});