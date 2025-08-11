const p1Display = document.querySelector("#p1-display");
const p2Display = document.querySelector("#p2-display");
const p1Button = document.querySelector("#p1-button");
const p2Button = document.querySelector("#p2-button");
const ResetButton = document.querySelector("#reset");
const maxPoint = document.querySelector("#winpoint");
// BUAT POINT AWALAN
let p1Score = 0;
let p2Score = 0;
let winPoint = 3;
let isGameOver = false;

// FUNCTION
function resetScore() {
  isGameOver = false;
  p1Score = 0;
  p2Score = 0;
  p1Display.textContent = 0;
  p2Display.textContent = 0;
}

//event2
p1Button.addEventListener("click", () => {
  if (!isGameOver) {
    p1Score += 1;
    if (p1Score === winPoint) {
      isGameOver = true;
    }
    p1Display.textContent = p1Score;
  }
});

p2Button.addEventListener("click", () => {
  if (!isGameOver) {
    p2Score += 1;
    if (p2Score === winPoint) {
      isGameOver = true;
    }
    p2Display.textContent = p2Score;
  }
});

maxPoint.addEventListener("change", function () {
  winPoint = parseInt(this.value);
  resetScore();
});
ResetButton.addEventListener("click", () => {
  resetScore();
});

function updateDateTime() {
  const now = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const dateStr = now.toLocaleDateString("id-ID", options);
  const timeStr = now.toLocaleTimeString("id-ID");
  document.getElementById("datetime").textContent = `${dateStr} | ${timeStr}`;
}
setInterval(updateDateTime, 1000);
updateDateTime();
