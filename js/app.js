// Select elements
const yesBtn = document.querySelector("#yes");
const noBtn  = document.querySelector("#no");
const gifImg = document.querySelector("#gif");
const textEl = document.querySelector("#text");
const video  = document.querySelector("video");

let count = 2;

// All paths now use relative folder "resources/" (no ../)
// Make sure your folder is named exactly "resources" (lowercase)
const gifs = [
  "resources/cat-heart.gif",     // initial (already shown)
  "resources/ausure.gif",        // count 2
  "resources/sshocked-1.gif",    // count 3
  "resources/ccrying.gif",       // count 4
  "resources/presscrying.gif",   // count 5
  "resources/idc.gif",           // extra (unused here but preloaded)
  "resources/kiss.gif"           // used on Yes
];

// Preload all gifs to make changes feel instant
gifs.forEach(src => {
  const img = new Image();
  img.src = src;
});

// ────────────────────────────────────────────────
// "No" button – gets more desperate each click
// ────────────────────────────────────────────────
noBtn.addEventListener("click", () => {
  if (count === 2) {
    gifImg.src = "resources/ausure.gif";
    textEl.innerHTML = "You meant to press YES right? 🤨";
    yesBtn.style.height = "65%";
    yesBtn.style.width  = "60%";
    noBtn.style.width   = "30%";
    count++;
  } 
  else if (count === 3) {
    gifImg.src = "resources/sshocked-1.gif";
    textEl.innerHTML = "Your hand must have slipped right? 😲";
    yesBtn.style.height = "70%";
    yesBtn.style.width  = "70%";
    noBtn.style.width   = "20%";
    count++;
  } 
  else if (count === 4) {
    gifImg.src = "resources/ccrying.gif";
    textEl.innerHTML = "I'm gonna cry 😭";
    yesBtn.style.height = "80%";
    yesBtn.style.width  = "80%";
    noBtn.style.fontSize = "4vh";
    noBtn.style.width    = "10%";
    count++;
  } 
  else if (count === 5) {
    gifImg.src = "resources/presscrying.gif";
    textEl.innerHTML = "Pretty Please 🥺😘";
    yesBtn.style.height = "90%";
    yesBtn.style.width  = "96%";
    noBtn.style.display = "none";
    // count++ is optional here – you can leave it or remove
  }
});

// ────────────────────────────────────────────────
// "Yes" button – happy ending
// ────────────────────────────────────────────────
yesBtn.addEventListener("click", () => {
  video.style.display = "block";
  gifImg.src = "resources/kiss.gif";
  textEl.innerHTML = "Knew it babe 😘";

  // Create a container for buttons
  const buttonContainer = document.createElement("div");
  buttonContainer.style.display = "flex";
  buttonContainer.style.gap = "15px";
  buttonContainer.style.justifyContent = "center";
  buttonContainer.style.marginTop = "20px";
  buttonContainer.style.flexWrap = "wrap";

  // Next page button (e-letter card)
  const nextBtn = document.createElement("button");
  nextBtn.innerHTML = "Open Card 💌";
  nextBtn.style.padding = "10px 20px";
  nextBtn.style.fontSize = "1.2rem";
  nextBtn.style.backgroundColor = "#ff006e";
  nextBtn.style.color = "white";
  nextBtn.style.border = "none";
  nextBtn.style.borderRadius = "10px";
  nextBtn.style.cursor = "pointer";
  nextBtn.style.fontWeight = "bold";
  nextBtn.addEventListener("click", () => {
    window.location.href = "./valentines-e-letter-card/index.html";
  });

  buttonContainer.appendChild(nextBtn);

  yesBtn.replaceWith(buttonContainer);
  noBtn.style.display = "none";

  // Hide video after 9 seconds
  setTimeout(() => {
    video.style.display = "none";
  }, 9000);
});