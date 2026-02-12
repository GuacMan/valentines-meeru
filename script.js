const noBtn = document.getElementById("noBtn");
const area = document.getElementById("buttonsArea");

const messages = [
  "You're breaking my heart",
  "Na karo",
  "pleaseeeeee say yes meerruuu",
  "baby aisse nhi karte",
  "bhot burri baat hai",
  "sad hojaonga",
  "NHI KARO KYA MASLA HAI",
  "please please please please please",
  "Jaanu Maanu just say yes",
  "Sahi hai dekhliya :("
];

let i = 0;

function moveNo() {
  const pad = 10;
  const maxX = area.clientWidth - noBtn.offsetWidth - pad;
  const maxY = area.clientHeight - noBtn.offsetHeight - pad;

  const x = pad + Math.random() * Math.max(0, maxX);
  const y = pad + Math.random() * Math.max(0, maxY);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

// Make it dodge BEFORE you can click it (desktop)
noBtn.addEventListener("mouseenter", moveNo);

// Mobile: dodge when they try to touch it
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNo();
}, { passive: false });

// If they somehow click it: show message THEN move away
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  noBtn.textContent = messages[i];
  i = (i + 1) % messages.length;
  moveNo();
});

// Start with a random position (after layout)
window.addEventListener("load", () => {
  noBtn.style.position = "absolute";
  moveNo();
});

function handleYesClick() {
  window.location.href = "yes_page.html";
}
