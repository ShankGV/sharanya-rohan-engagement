"use strict";

const INVITATION = Object.freeze({
  couple: Object.freeze({ first: "Sharanya", second: "Roshan" }),
  occasion: "Engagement Ceremony",
  startsAt: "2027-01-27T13:30:00Z",
  timeZone: "Asia/Kolkata",
  durationHours: 2,
  venue: Object.freeze({
    name: "DSR Function Hall",
    city: "Kadapa",
    state: "Andhra Pradesh",
    country: "India",
    mapsQuery: "DSR Function Hall, Kadapa, Andhra Pradesh, India"
  }),
  description: "Join Sharanya and Roshan to celebrate the beginning of their forever.",
  canonicalUrl: "https://shankgv.github.io/"
});

const eventStart = new Date(INVITATION.startsAt);
const eventEnd = new Date(eventStart.getTime() + INVITATION.durationHours * 60 * 60 * 1000);
const $ = (selector) => document.querySelector(selector);
const page = $("#page");
const ribbon = $("#ribbon-control");
const celebration = $("#celebration");
document.body.classList.add("is-sealed");
const guestName = new URLSearchParams(window.location.search).get("to")?.trim();
const safeGuestName = guestName ? Array.from(guestName).slice(0, 80).join("") : "";
const fullVenue = [
  INVITATION.venue.name,
  INVITATION.venue.city,
  INVITATION.venue.state,
  INVITATION.venue.country
].join(", ");

function displayEventDetails() {
  document.querySelector('meta[property="og:url"]').content = INVITATION.canonicalUrl;
  document.querySelector('link[rel="canonical"]').href = INVITATION.canonicalUrl;
  $("#sharanya-name").textContent = INVITATION.couple.first;
  $("#roshan-name").textContent = INVITATION.couple.second;
  $("#farewell-sharanya").textContent = INVITATION.couple.first;
  $("#farewell-roshan").textContent = INVITATION.couple.second;

  if (safeGuestName) {
    $("#guest-greeting").textContent =
      `Dear ${safeGuestName},\nYou are specially invited to celebrate this beautiful occasion with us.`;
  } else {
    $("#guest-greeting").textContent =
      "You are warmly invited to celebrate this beautiful occasion with us.";
  }

  const dateParts = new Intl.DateTimeFormat("en-IN", {
    timeZone: INVITATION.timeZone,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).formatToParts(eventStart);
  const datePart = (type) => dateParts.find((part) => part.type === type).value;
  const eventTime = new Intl.DateTimeFormat("en-US", {
    timeZone: INVITATION.timeZone,
    hour: "numeric",
    minute: "2-digit",
    hourCycle: "h12"
  }).format(eventStart);

  $("#card-event").textContent = INVITATION.occasion;
  $("#card-date").textContent =
    `${datePart("weekday")}, ${datePart("day")} ${datePart("month")} ${datePart("year")}`;
  $("#card-time").textContent = `${eventTime} IST · ${INVITATION.venue.name}, ${INVITATION.venue.city}`;
  $("#date-weekday").textContent = datePart("weekday");
  $("#date-day").textContent = datePart("day");
  $("#date-month").textContent = datePart("month");
  $("#date-year").textContent = datePart("year");
  $("#occasion-label").textContent = INVITATION.occasion;
  $("#venue-name").textContent = INVITATION.venue.name;
  $("#venue-address").textContent =
    `${INVITATION.venue.city}, ${INVITATION.venue.state}, ${INVITATION.venue.country}`;

  const mapUrl = new URL("https://www.google.com/maps/search/");
  mapUrl.searchParams.set("api", "1");
  mapUrl.searchParams.set("query", INVITATION.venue.mapsQuery);
  $("#directions-link").href = mapUrl.toString();

  const calendarUrl = new URL("https://calendar.google.com/calendar/render");
  calendarUrl.searchParams.set("action", "TEMPLATE");
  calendarUrl.searchParams.set(
    "text",
    `${INVITATION.occasion} — ${INVITATION.couple.first} & ${INVITATION.couple.second}`
  );
  calendarUrl.searchParams.set(
    "dates",
    `${calendarDate(eventStart)}/${calendarDate(eventEnd)}`
  );
  calendarUrl.searchParams.set("details", INVITATION.description);
  calendarUrl.searchParams.set("location", fullVenue);
  calendarUrl.searchParams.set("ctz", INVITATION.timeZone);
  $("#calendar-link").href = calendarUrl.toString();
}

function calendarDate(date) {
  return date.toISOString().replaceAll("-", "").replaceAll(":", "").replace(".000", "");
}

let lastCountdown = "";
let countdownInterval;

function updateCountdown() {
  const remaining = eventStart.getTime() - Date.now();
  const values = {};
  if (remaining > 0) {
    const totalSeconds = Math.floor(remaining / 1000);
    values.days = String(Math.floor(totalSeconds / 86400)).padStart(2, "0");
    values.hours = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
    values.minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    values.seconds = String(totalSeconds % 60).padStart(2, "0");
    $("#countdown-note").textContent =
      "Every second brings us closer to a day we’ll hold forever.";
  } else {
    Object.assign(values, { days: "00", hours: "00", minutes: "00", seconds: "00" });
    if (Date.now() < eventEnd.getTime()) {
      $("#countdown-title").innerHTML = "Our day is<br><em>here.</em>";
      $("#countdown-note").textContent =
        "Our celebration is underway. We’re so glad you’re here.";
    } else {
      $("#countdown-title").innerHTML = "A day held<br><em>forever.</em>";
      $("#countdown-note").textContent =
        "With grateful hearts, thank you for celebrating this beautiful beginning with us.";
    }
  }

  const currentCountdown = Object.values(values).join(":");
  for (const [unit, value] of Object.entries(values)) {
    const number = $(`#${unit}`);
    if (number.textContent !== value) {
      number.textContent = value;
      number.classList.remove("is-changing");
      void number.offsetWidth;
      number.classList.add("is-changing");
    }
  }
  if (currentCountdown !== lastCountdown) {
    $("#countdown").setAttribute(
      "aria-label",
      remaining > 0
        ? `${values.days} days, ${values.hours} hours, ${values.minutes} minutes, ${values.seconds} seconds remaining`
        : $("#countdown-note").textContent
    );
    lastCountdown = currentCountdown;
  }
  if (remaining <= 0 && countdownInterval) {
    window.clearInterval(countdownInterval);
    countdownInterval = undefined;
  }
}

let opened = false;

function openInvitation(focusCard = true) {
  if (opened) return;
  opened = true;
  celebration.inert = false;
  document.body.classList.remove("is-sealed");
  page.classList.add("is-opening");
  const revealDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1250;
  window.setTimeout(() => {
    page.classList.remove("page--sealed", "is-opening");
    page.classList.add("is-open");
    $("#invitation-card").inert = false;
    if (focusCard) $("#card-continue").focus({ preventScroll: true });
  }, revealDelay);
}

$("#skip-opening").addEventListener("click", openInvitation);
ribbon.addEventListener("click", openInvitation);

let pointerStart;
let dragged = false;

ribbon.addEventListener("pointerdown", (event) => {
  pointerStart = { x: event.clientX, y: event.clientY };
  dragged = false;
  ribbon.setPointerCapture(event.pointerId);
});

ribbon.addEventListener("pointermove", (event) => {
  if (!pointerStart || opened) return;
  const deltaX = event.clientX - pointerStart.x;
  const deltaY = event.clientY - pointerStart.y;
  ribbon.style.setProperty("--drag-x", `${deltaX * 0.32}px`);
  ribbon.style.setProperty("--drag-y", `${deltaY * 0.32}px`);
  if (Math.hypot(deltaX, deltaY) > 48) {
    dragged = true;
    openInvitation();
  }
});

function resetRibbonDrag() {
  pointerStart = undefined;
  if (!opened) {
    ribbon.style.removeProperty("--drag-x");
    ribbon.style.removeProperty("--drag-y");
  }
}

ribbon.addEventListener("pointerup", resetRibbonDrag);
ribbon.addEventListener("pointercancel", resetRibbonDrag);
ribbon.addEventListener("lostpointercapture", resetRibbonDrag);
ribbon.addEventListener("click", (event) => {
  if (dragged) event.preventDefault();
});

const shareStatus = $("#share-status");

function invitationUrl() {
  const url = new URL(window.location.href);
  url.hash = "";
  return url.toString();
}

async function copyInvitationLink() {
  const url = invitationUrl();
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
    } else {
      const field = document.createElement("textarea");
      field.value = url;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.append(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("The browser could not copy the invitation link.");
    }
    shareStatus.textContent = "Invitation link copied.";
  } catch (error) {
    shareStatus.textContent =
      error instanceof Error && error.message !== "The browser could not copy the invitation link."
        ? "Copy is unavailable here. Select and copy the page address from your browser."
        : "Copy isn’t available right now. Select and copy the page address from your browser.";
  }
}

$("#copy-button").addEventListener("click", copyInvitationLink);
$("#share-button").addEventListener("click", async () => {
  if (!navigator.share) {
    await copyInvitationLink();
    return;
  }

  try {
    await navigator.share({
      title: `${INVITATION.couple.first} & ${INVITATION.couple.second} — ${INVITATION.occasion}`,
      text: INVITATION.description,
      url: invitationUrl()
    });
  } catch (error) {
    if (error instanceof Error && error.name !== "AbortError") {
      shareStatus.textContent =
        "Sharing isn’t available right now. You can copy the invitation link instead.";
    }
  }
});

displayEventDetails();
updateCountdown();
countdownInterval = window.setInterval(updateCountdown, 1000);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  document.querySelectorAll(".chapter, .countdown-inner, .venue-art, .venue-copy, .farewell").forEach((section) => {
    section.classList.add("reveal-on-scroll");
    revealObserver.observe(section);
  });
} else {
  document.querySelectorAll(".chapter, .countdown-inner, .venue-art, .venue-copy, .farewell")
    .forEach((section) => section.classList.add("is-visible"));
}

$("#skip-to-celebration").addEventListener("click", (event) => {
  event.preventDefault();
  if (opened) {
    $("#our-day").scrollIntoView();
    return;
  }
  openInvitation(false);
  const revealDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 40 : 1350;
  window.setTimeout(() => {
    $("#our-day").scrollIntoView();
    $("#day-title").focus({ preventScroll: true });
  }, revealDelay);
});
