// Navbar scroll effect
window.addEventListener("scroll", function () {
  let nav = document.getElementById("navbar");
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

// Dark / Light mode toggle
function toggleMode() {
  document.body.classList.toggle("light");
}

/* =========================
   CARD - MOUSE FOLLOW LIGHT
========================= */
document.querySelectorAll(".card").forEach(card => {

  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--x", x + "px");
    card.style.setProperty("--y", y + "px");
  });

});

/* =========================
   BUTTON - CURSOR GLOW
========================= */
document.querySelectorAll(".btn").forEach(btn => {

  btn.addEventListener("mousemove", e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    btn.style.setProperty("--x", x + "px");
    btn.style.setProperty("--y", y + "px");
  });

});

/* =========================
   NAV LINKS - UNDERLINE FOLLOW
========================= */
document.querySelectorAll("ul li a").forEach(link => {

  link.addEventListener("mousemove", e => {
    const rect = link.getBoundingClientRect();
    const x = e.clientX - rect.left;

    link.style.setProperty("--x", x + "px");
  });

});

/* =========================
   HERO PARALLAX (VERY SUBTLE)
========================= */
const hero = document.querySelector(".hero");

hero.addEventListener("mousemove", e => {
  const moveX = (e.clientX - window.innerWidth / 2) / 40;
  const moveY = (e.clientY - window.innerHeight / 2) / 40;

  hero.style.backgroundPosition = `${moveX}px ${moveY}px`;
});