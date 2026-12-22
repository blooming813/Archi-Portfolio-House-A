// House A — Case 01 interactions (no external dependencies)
(function () {
  "use strict";

  // Scroll reveal
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // Estimate chart (CAD, order-of-magnitude ranges)
  var items = [
    ["철거 · 수영장 제거", 35000, 55000],
    ["기초 · 지하 · 방수", 85000, 120000],
    ["골조 · 구조", 180000, 240000],
    ["외장 · 지붕 · 창호", 140000, 190000],
    ["설비 MEP", 90000, 130000],
    ["내부 마감", 220000, 300000],
    ["조경 · 진입로", 40000, 70000],
    ["설계 · 허가 · 조사", 60000, 90000]
  ];
  var subLow = items.reduce(function (s, i) { return s + i[1]; }, 0);
  var subHigh = items.reduce(function (s, i) { return s + i[2]; }, 0);
  var contLow = Math.round(subLow * 0.10), contHigh = Math.round(subHigh * 0.10);
  items.push(["예비비 10%", contLow, contHigh]);
  var maxHigh = Math.max.apply(null, items.map(function (i) { return i[2]; }));
  var fmt = function (n) { return "$" + n.toLocaleString("en-CA"); };

  var box = document.getElementById("estimate");
  if (box) {
    items.forEach(function (i) {
      var row = document.createElement("div");
      row.className = "est-row";
      row.innerHTML = "<span></span><div class='est-bar'><div class='est-fill'></div></div><span></span>";
      row.children[0].textContent = i[0];
      row.children[2].textContent = fmt(i[1]) + " – " + fmt(i[2]);
      row.querySelector(".est-fill").dataset.w = Math.round(i[2] / maxHigh * 100);
      box.appendChild(row);
    });
    var total = document.createElement("div");
    total.className = "est-row total";
    total.innerHTML = "<span>합계 (개략)</span><span></span><span></span>";
    total.children[2].textContent = fmt(subLow + contLow) + " – " + fmt(subHigh + contHigh) + " CAD";
    box.appendChild(total);

    var animate = function () {
      box.querySelectorAll(".est-fill").forEach(function (f) { f.style.width = f.dataset.w + "%"; });
    };
    if ("IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { animate(); io2.disconnect(); }
      }, { threshold: 0.2 });
      io2.observe(box);
    } else { animate(); }
  }

  // Sun path slider
  var range = document.getElementById("sunRange");
  var dot = document.getElementById("sunDot");
  var label = document.getElementById("sunLabel");
  function setSun(v) {
    var t = v / 100;                       // 0 = morning east, 1 = evening west
    var angle = Math.PI * (1 - t);
    var cx = 280 + 220 * Math.cos(angle);
    var cy = 280 - 220 * Math.sin(angle);
    if (dot) { dot.setAttribute("cx", cx.toFixed(1)); dot.setAttribute("cy", cy.toFixed(1)); }
    if (label) {
      label.textContent = t < 0.33 ? "아침 — 주방과 뒷마당에 빛"
        : t < 0.7 ? "낮 — 남쪽 빛, 홈오피스는 북쪽에서 안정"
        : "오후 — 서쪽 거실, 차양과 나무로 거르기";
    }
  }
  if (range) {
    setSun(Number(range.value));
    range.addEventListener("input", function () { setSun(Number(range.value)); });
  }

  // Plan -> mass toggle
  var btn = document.getElementById("massBtn");
  var mass = document.getElementById("massBox");
  if (btn && mass) {
    btn.addEventListener("click", function () {
      var up = mass.classList.toggle("up");
      btn.textContent = up ? "입체 → 평면으로 보기" : "평면 → 입체로 보기";
    });
  }
})();
