// PAGE LOAD EFFECT
window.addEventListener("load", () => {
  document.body.classList.add("page-loaded");
});

// PORTFOLIO MODAL
function openModal(title, img) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalImg").src = img;
  new bootstrap.Modal(document.getElementById("portfolioModal")).show();
}

// DARK MODE
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}

// SCROLL ANIMATION (SAFE)
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));


document.getElementById("demoForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Form submitted! We'll contact you shortly.");
  var modalEl = bootstrap.Modal.getInstance(document.getElementById('demoFormModal'));
  modalEl.hide();
});

