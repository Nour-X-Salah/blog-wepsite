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








/**
 * the login avatar
 */

const avatarSlider = document.getElementById("avatarSlider");
const eyes = document.getElementById("eyes");
const circle = document.querySelector(".girl-circle");

const femaleBtn = document.getElementById("femaleBtn");
const maleBtn = document.getElementById("maleBtn");

let currentGender = "female";

/* positions for each avatar */
const eyeSettings = {
    female: {
        desktop: { top: 210, left: 162, width: 95 },
        mobile: { top: 140, left: 110, width: 60 }
    },
    male: {
        desktop: { top: 205, left: 160, width: 90 },
        mobile: { top: 138, left: 108, width: 58 }
    }
};

function isMobileScreen() {
    return window.innerWidth <= 900;
}

function applyEyePosition(gender) {
    const mode = isMobileScreen() ? "mobile" : "desktop";
    const settings = eyeSettings[gender][mode];

    eyes.style.top = settings.top + "px";
    eyes.style.left = settings.left + "px";
    eyes.style.width = settings.width + "px";
}

function setActiveButton(gender) {
    femaleBtn.classList.remove("active");
    maleBtn.classList.remove("active");

    if (gender === "female") {
        femaleBtn.classList.add("active");
    } else {
        maleBtn.classList.add("active");
    }
}

function changeAvatar(gender) {
    currentGender = gender;

    // 1. hide eyes
    eyes.style.opacity = "0";

    if (gender === "male") {
        avatarSlider.style.transform = "translateX(-50%)";
    } else {
        avatarSlider.style.transform = "translateX(0)";
    }

    setActiveButton(gender);

    // 2. after slide finishes, update position and show eyes
    setTimeout(() => {
        applyEyePosition(gender);

        // show eyes again
        eyes.style.opacity = "1";
    }, 500); // same as CSS transition time
}

femaleBtn.addEventListener("click", function () {
    changeAvatar("female");
});

maleBtn.addEventListener("click", function () {
    changeAvatar("male");
});

document.addEventListener("mousemove", function (e) {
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

window.addEventListener("resize", function () {
    applyEyePosition(currentGender);
});

/* initial state */
changeAvatar("female");