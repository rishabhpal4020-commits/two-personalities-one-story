// CUSTOMIZE: Set the anniversary date below (YYYY-MM-DD).
// Example: const anniversaryDate = "2027-02-14";
const anniversaryDate = "2027-02-14";

const surpriseMessages = [
  "You bring the memories; you bring the laughter. Together, you make the good stuff.",
  "A favourite person can also be a favourite teammate.",
  "Different playlists, different plans, same team. Keep being you two."
];

const surpriseButton = document.getElementById("surpriseBtn");
const surpriseText = document.getElementById("surprise");
let messageIndex = 0;

surpriseButton.addEventListener("click", () => {
  surpriseText.textContent = surpriseMessages[messageIndex];
  messageIndex = (messageIndex + 1) % surpriseMessages.length;
});

function updateCountdown() {
  const target = new Date(`${anniversaryDate}T00:00:00`);
  const now = new Date();
  let remaining = target - now;

  if (Number.isNaN(target.getTime())) return;
  if (remaining < 0) {
    document.getElementById("countdown").innerHTML =
      "<p class='muted'>Your special day has arrived — make it memorable! ♡</p>";
    return;
  }

  const days = Math.floor(remaining / 86400000);
  remaining %= 86400000;
  const hours = Math.floor(remaining / 3600000);
  remaining %= 3600000;
  const minutes = Math.floor(remaining / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  const values = [days, hours, minutes, seconds];

  document.querySelectorAll("#countdown strong").forEach((el, i) => {
    el.textContent = String(values[i]).padStart(2, "0");
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);