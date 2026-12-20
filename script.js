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
