function joinNow() {
    alert("Welcome to PowerFit Gym 💪");
}

function sendMessage() {
    alert("Message Sent!");
}

// MOBILE MENU
function toggleMenu() {
    document.getElementById("nav").classList.toggle("active");
}

// SCROLL ANIMATION
window.addEventListener("scroll", () => {
    let elements = document.querySelectorAll(".fade");
    elements.forEach(el => {
        let position = el.getBoundingClientRect().top;
        let screen = window.innerHeight;

        if (position < screen - 100) {
            el.classList.add("show");
        }
    });
});