"use strict";

const eventStart = Date.UTC(2027, 0, 27, 13, 30, 0);
const eventEnd = Date.UTC(2027, 0, 27, 15, 30, 0);
const venue = "DSR Function Hall, Kadapa, Andhra Pradesh, India";

const guestName = new URLSearchParams(window.location.search).get("to")?.trim();
const greeting = document.getElementById("guest-greeting");

if (guestName) {
  greeting.textContent = `Dear ${guestName}, you are cordially invited to celebrate`;
} else {
  greeting.textContent = "You are joyfully invited to celebrate";
}

const calendarParams = new URLSearchParams({
  action: "TEMPLATE",
  text: "Engagement Celebration — Sharanya & Roshan",
  dates: "20270127T133000Z/20270127T153000Z",
  details: "Join Sharanya and Roshan to celebrate their engagement.",
  location: venue,
  ctz: "Asia/Kolkata"
});
document.getElementById("calendar-link").href =
  `https://calendar.google.com/calendar/render?${calendarParams.toString()}`;

const countdownParts = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};

function updateCountdown() {
  const remaining = eventStart - Date.now();
  if (remaining <= 0) {
    Object.values(countdownParts).forEach((part) => { part.textContent = "00"; });
    document.getElementById("countdown-title").textContent = "Today is the day.";
    return;
  }

  const seconds = Math.floor(remaining / 1000);
  countdownParts.days.textContent = String(Math.floor(seconds / 86400)).padStart(2, "0");
  countdownParts.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  countdownParts.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  countdownParts.seconds.textContent = String(seconds % 60).padStart(2, "0");
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

const status = document.getElementById("share-status");
const shareButton = document.getElementById("share-button");
const copyButton = document.getElementById("copy-button");

shareButton.addEventListener("click", async () => {
  const shareData = {
    title: "Sharanya & Roshan — Engagement Celebration",
    text: "You are invited to celebrate the engagement of Sharanya & Roshan.",
    url: window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== "AbortError") {
        status.textContent = "Sharing isn’t available right now. You can copy the invitation link instead.";
      }
    }
    return;
  }

  await copyInvitationLink();
});

copyButton.addEventListener("click", copyInvitationLink);

async function copyInvitationLink() {
  try {
    await navigator.clipboard.writeText(window.location.href);
    status.textContent = "Invitation link copied.";
  } catch {
    status.textContent = "Copy isn’t available here. Select and copy the page address from your browser.";
  }
}
