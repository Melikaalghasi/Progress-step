const progress = document.getElementById("progress");
const circles = document.querySelectorAll(".circle");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

let currentActive = Number(localStorage.getItem("step")) || 1;

update();

next.addEventListener("click", () => {
    currentActive++;
    if (currentActive > circles.length) {
        currentActive = circles.length;
    }
    saveAndUpdate();
});

prev.addEventListener("click", () => {
    currentActive--;
    if (currentActive < 1) {
        currentActive = 1;
    }
    saveAndUpdate();
});

circles.forEach((circle, index) => {
    circle.addEventListener("click", () => {
        currentActive = index + 1;
        saveAndUpdate();
    });
});

function saveAndUpdate() {
    localStorage.setItem("step", currentActive);
    update();
}

function update() {
    circles.forEach((circle, index) => {
        if (index < currentActive) {
            circle.classList.add("active");
        } else {
            circle.classList.remove("active");
        }
    });

    const actives = document.querySelectorAll(".active");
    progress.style.width =
        ((actives.length - 1) / (circles.length - 1)) * 100 + "%";

    prev.disabled = currentActive === 1;
    next.disabled = currentActive === circles.length;
}

const toggle = document.getElementById("themeToggle");

// Theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark");
    toggle.checked = true;
}

toggle.addEventListener("change", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
});