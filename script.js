(function () {
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelectorAll(".site-nav a");
  const statusDots = document.querySelectorAll("[data-status-dot]");
  const statusTexts = document.querySelectorAll("[data-status-text]");
  const statusSubs = document.querySelectorAll("[data-status-sub]");
  const timeEls = document.querySelectorAll("[data-bkk-time]");
  const dayEls = document.querySelectorAll("[data-bkk-day]");

  function setNav(open) {
    document.body.classList.toggle("nav-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(open));
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setNav(!document.body.classList.contains("nav-open"));
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setNav(false);
    });
  });

  function bangkokParts() {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Bangkok",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).formatToParts(new Date());
    const get = function (type) {
      const part = parts.find(function (item) {
        return item.type === type;
      });
      return part ? part.value : "";
    };
    let hour = parseInt(get("hour"), 10);
    if (hour === 24) {
      hour = 0;
    }
    return {
      day: get("weekday"),
      hour: hour,
      minute: get("minute")
    };
  }

  function updateStatus() {
    const current = bangkokParts();
    const dayIndex = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[current.day];
    const closeHour = dayIndex === 5 || dayIndex === 6 ? 24 : 23;
    const isOpen = current.hour >= 16 && current.hour < closeHour;
    const time = String(current.hour).padStart(2, "0") + ":" + current.minute;
    const status = isOpen ? "Open now" : "Closed";
    const sub = isOpen ? "Closes " + (closeHour === 24 ? "midnight" : closeHour + ":00") : "Opens 16:00";

    statusDots.forEach(function (dot) {
      dot.classList.toggle("open", isOpen);
    });
    statusTexts.forEach(function (el) {
      el.textContent = status;
    });
    statusSubs.forEach(function (el) {
      el.textContent = sub;
    });
    timeEls.forEach(function (el) {
      el.textContent = time + " ICT";
    });
    dayEls.forEach(function (el) {
      el.textContent = current.day.toUpperCase();
    });
  }

  updateStatus();
  window.setInterval(updateStatus, 20000);
}());
