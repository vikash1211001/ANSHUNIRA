function toggleMenu() {
    document.getElementById("nav").classList.toggle("active");
}

const track = document.querySelector('.strip-track');

let position = -100; // start from left outside
let speed = 0.5;

function animate() {
    position += speed;

    // jab pura right chala jaye to reset
    if (position > window.innerWidth) {
        position = -track.offsetWidth;
    }

    track.style.transform = `translateX(${position}px)`;

    requestAnimationFrame(animate);
}

animate();

document.querySelector(".yt-btn").addEventListener("click", () => {
    console.log("User visited YouTube channel");
});