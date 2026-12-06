/* script.js - Wanderly Travels (Module 4: validation and interactivity) */

/* 1. Validation and calculation functions */
function validName(v)  { return /^[A-Za-z][A-Za-z .'-]{2,39}$/.test(v.trim()); }
function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }
function validPhone(v) { return /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")); }
function validDate(v, today) {                  // travel date must be today or later
  if (!v) return false;
  today = today || new Date();
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return new Date(v + "T00:00:00") >= t;
}
function totalCost(price, people) {             // price per person x travellers
  price = Number(price); people = Number(people);
  if (!(price > 0) || !(people >= 1 && people <= 20)) return null;
  return price * Math.floor(people);
}

/* 2. Page behaviour (runs in the browser only) */
function startPage() {
  // Inquiry form: show an error under each wrong field
  const form = document.getElementById("inquiry-form");
  if (form) {
    const checks = [
      ["name",  validName,  "Enter your full name (3-40 letters)."],
      ["email", validEmail, "Enter a valid e-mail address."],
      ["phone", validPhone, "Enter a 10-digit mobile number."],
      ["date",  validDate,  "Choose today or a future date."]
    ];
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let ok = true;
      checks.forEach(function (c) {
        const box = document.getElementById(c[0]);
        const good = c[1](box.value);
        box.nextElementSibling.textContent = good ? "" : c[2];
        box.setAttribute("aria-invalid", String(!good));
        if (!good) ok = false;
      });
      document.getElementById("form-success").hidden = !ok;   // demo: no server
    });
  }

  // Mobile menu button
  const btn = document.getElementById("menu-btn");
  if (btn) btn.onclick = function () {
    document.getElementById("menu").classList.toggle("open");
  };

  // Budget filter on the package table
  const filter = document.getElementById("budget-filter");
  if (filter) filter.onchange = function () {
    const max = Number(filter.value) || Infinity;
    document.querySelectorAll("table.packages tbody tr").forEach(function (row) {
      row.hidden = Number(row.dataset.price) > max;
    });
  };

  // Live cost estimator
  const price = document.getElementById("pkg-price");
  const people = document.getElementById("pkg-people");
  if (price && people) {
    const show = function () {
      const t = totalCost(price.value, people.value);
      document.getElementById("pkg-total").textContent =
        t === null ? "Enter 1 to 20 travellers" : "Estimated cost: Rs. " + t.toLocaleString("en-IN");
    };
    price.onchange = show;
    people.oninput = show;
  }

  // Back-to-top button (appears after scrolling 300 px)
  const top = document.getElementById("back-to-top");
  window.onscroll = function () { top.hidden = window.scrollY < 300; };
  top.onclick = function () { window.scrollTo({ top: 0, behavior: "smooth" }); };

  // Highlight the active menu link
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#menu a").forEach(function (a) {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", startPage);
} else {
  module.exports = { validName, validEmail, validPhone, validDate, totalCost };
}
