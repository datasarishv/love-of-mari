

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (event) => { glow.style.left = event.clientX + "px"; glow.style.top = event.clientY + "px"; });

/* SCROLL */

function scrollToStory() { document.getElementById("story").scrollIntoView({ behavior: "smooth" }); }

/* SURPRISE */

function openSurprise() { document .getElementById("surpriseModal") .classList .add("active");

createHearts(); }

function closeSurprise() { document .getElementById("surpriseModal") .classList .remove("active"); }

/* FLOATING HEARTS */

function createHearts() {

for (let i = 0; i < 20; i++) {

setTimeout(() => {

const heart = document.createElement("div");

heart.className = "floating-heart";

heart.innerHTML = "♥";

heart.style.left = Math.random() * 100 + "vw";

heart.style.fontSize = (Math.random() * 20 + 12) + "px";

heart.style.animationDuration = (Math.random() * 3 + 3) + "s";

document.body.appendChild(heart);

setTimeout(() => { heart.remove(); }, 5000);

}, i * 100);

} }

/* CLOSE MODAL OUTSIDE */

document .getElementById("surpriseModal") .addEventListener("click", function(event) {

if (event.target === this) { closeSurprise(); }

});

/* ESC */

document.addEventListener("keydown", (event) => {

if (event.key === "Escape") { closeSurprise(); }

});

/* COUNTER */

const startDate = new Date("2026-04-20T00:00:00");

function updateCounter() {

const now = new Date();

let difference = now.getTime() - startDate.getTime();

if (difference < 0) { difference = 0; }

const seconds = Math.floor(difference / 1000);

const days = Math.floor(seconds / 86400);

const hours = Math.floor( (seconds % 86400) / 3600 );

const minutes = Math.floor( (seconds % 3600) / 60 );

const secs = seconds % 60;

document.getElementById("counter").innerText = String(days).padStart(2, "0") + " : " + String(hours).padStart(2, "0") + " : " + String(minutes).padStart(2, "0") + " : " + String(secs).padStart(2, "0"); }

updateCounter();

setInterval(updateCounter, 1000);

/* MUSIC BUTTON */

let musicPlaying = false;

function toggleMusic() {

const text = document.getElementById("musicText");

musicPlaying = !musicPlaying;

if (musicPlaying) {

text.innerText = "Playing...";

} else {

text.innerText = "Music";

} } 