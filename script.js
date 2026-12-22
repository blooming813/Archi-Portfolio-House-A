const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const navGroups = [...document.querySelectorAll(".nav-group")];

function closeSubmenus(except = null) {
  for (const group of navGroups) {
    if (group === except) continue;
    group.querySelector(".nav-trigger").setAttribute("aria-expanded", "false");
  }
}

function closeMobileNavigation() {
  navigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

for (const group of navGroups) {
  const trigger = group.querySelector(".nav-trigger");
  trigger.addEventListener("click", () => {
    const shouldOpen = trigger.getAttribute("aria-expanded") !== "true";
    closeSubmenus(group);
    trigger.setAttribute("aria-expanded", String(shouldOpen));
  });
}

menuToggle.addEventListener("click", () => {
  const shouldOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(shouldOpen));
  navigation.classList.toggle("is-open", shouldOpen);
  if (!shouldOpen) closeSubmenus();
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeSubmenus();
    closeMobileNavigation();
  }
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-group")) closeSubmenus();
  if (!event.target.closest(".site-header")) {
    closeMobileNavigation();
    closeSubmenus();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSubmenus();
    closeMobileNavigation();
  }
});

window.addEventListener("resize", () => {
  if (window.matchMedia("(min-width: 641px)").matches) closeMobileNavigation();
});

/* House A — Case 01 interactions */
(function () {
  "use strict";

  var items = [
    ["Demolition and pool removal", 35000, 55000],
    ["Foundation, basement, waterproofing", 85000, 120000],
    ["Structure and framing", 180000, 240000],
    ["Envelope, roof, windows", 140000, 190000],
    ["Mechanical, electrical, plumbing", 90000, 130000],
    ["Interior finishes", 220000, 300000],
    ["Landscaping and driveway", 40000, 70000],
    ["Design, permits, surveys", 60000, 90000]
  ];
  var subLow = items.reduce(function (s, i) { return s + i[1]; }, 0);
  var subHigh = items.reduce(function (s, i) { return s + i[2]; }, 0);
  var contLow = Math.round(subLow * 0.10);
  var contHigh = Math.round(subHigh * 0.10);
  items.push(["Contingency, 10%", contLow, contHigh]);
  var maxHigh = Math.max.apply(null, items.map(function (i) { return i[2]; }));
  var fmt = function (n) { return "$" + n.toLocaleString("en-CA"); };

  var box = document.getElementById("estimate-chart");
  if (box) {
    items.forEach(function (i) {
      var row = document.createElement("div");
      row.className = "est-row";
      row.innerHTML = "<span></span><div class='est-bar'><div class='est-fill'></div></div><span class='est-value'></span>";
      row.children[0].textContent = i[0];
      row.children[2].textContent = fmt(i[1]) + " – " + fmt(i[2]);
      row.querySelector(".est-fill").dataset.w = Math.round(i[2] / maxHigh * 100);
      box.appendChild(row);
    });
    var total = document.createElement("div");
    total.className = "est-row total";
    total.innerHTML = "<span>Total, order of magnitude</span><span></span><span class='est-value'></span>";
    total.children[2].textContent = fmt(subLow + contLow) + " – " + fmt(subHigh + contHigh) + " CAD";
    box.appendChild(total);

    var animate = function () {
      box.querySelectorAll(".est-fill").forEach(function (f) { f.style.width = f.dataset.w + "%"; });
    };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { animate(); io.disconnect(); }
      }, { threshold: 0.15 });
      io.observe(box);
    } else {
      animate();
    }
  }

  var range = document.getElementById("sun-range");
  var dot = document.getElementById("sun-dot");
  var label = document.getElementById("sun-label");
  function setSun(v) {
    var t = v / 100;
    var angle = Math.PI * (1 - t);
    var cx = 380 + 295 * Math.cos(angle);
    var cy = 380 - 295 * Math.sin(angle);
    if (dot) {
      dot.setAttribute("cx", cx.toFixed(1));
      dot.setAttribute("cy", cy.toFixed(1));
    }
    if (label) {
      label.textContent = t < 0.33
        ? "Morning — light in the kitchen and garden"
        : t < 0.7
          ? "Midday — south light; offices stay calm in north light"
          : "Afternoon — west living room, filtered by shade and trees";
    }
  }
  if (range) {
    setSun(Number(range.value));
    range.addEventListener("input", function () { setSun(Number(range.value)); });
  }

  var button = document.getElementById("mass-button");
  var mass = document.getElementById("mass-box");
  if (button && mass) {
    button.addEventListener("click", function () {
      var up = mass.classList.toggle("up");
      button.textContent = up ? "Massing → plan" : "Plan → massing";
    });
  }
})();
