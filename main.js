// Menu Toggle

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuBtn.innerHTML = navLinks.classList.contains("open")
    ? '<i class="ri-close-line"></i>'
    : '<i class="ri-menu-line"></i>';
});

// Active Link Scroll

const links = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let fromTop = window.scrollY + 70;
  links.forEach((link) => {
    const section = document.querySelector(link.hash);
    if (
      section.offsetTop <= fromTop &&
      section.offsetTop + section.offsetHeight > fromTop
    ) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});

// Scroll Animation

const cards = document.querySelectorAll(".bike-card, .helmet-card");
function showOnScroll() {
  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      card.classList.add("show");
    }
  });
}
window.addEventListener("scroll", showOnScroll);
showOnScroll();

//Contact Form

document.querySelector(".contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you for contacting Rawat Bike Seller!");
});

// Search Function

// Bikes Search + Image Preview

const searchInput = document.getElementById("searchInput");
const bikeCards = document.querySelectorAll(".bike-card");
const previewContainer = document.createElement("div");
previewContainer.classList.add("preview-container");
previewContainer.innerHTML = `
  <span class="close-btn" onclick="this.parentElement.style.display='none'">✖</span>
  <img id="previewImage" src="" alt="Bike Preview" />
`;
document.body.appendChild(previewContainer);

const previewImage = previewContainer.querySelector("#previewImage");

// Search bikes by name

searchInput.addEventListener("input", function () {
  const searchText = this.value.toLowerCase();
  let anyVisible = false;
  bikeCards.forEach((card) => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    if (name.includes(searchText)) {
      card.style.display = "block";
      anyVisible = true;

      // Click to show preview

      card.onclick = function () {
        previewImage.src = card.querySelector("img").src;
        previewContainer.style.display = "flex";
      };
    } else {
      card.style.display = "none";
    }
  });

  if (!anyVisible) {
    previewContainer.style.display = "none";
  }
});

// Helmets Search + Image Preview

const helmetCards = document.querySelectorAll(".helmet-card");
const helmetPreviewContainer = document.createElement("div");
helmetPreviewContainer.classList.add("preview-container");
helmetPreviewContainer.innerHTML = `
  <span class="close-btn" onclick="this.parentElement.style.display='none'">✖</span>
  <img id="helmetPreviewImage" src="" alt="Helmet Preview" />
`;
document.body.appendChild(helmetPreviewContainer);

const helmetPreviewImage = helmetPreviewContainer.querySelector("#helmetPreviewImage");

// Optional: If you later add separate helmet search bar

searchInput.addEventListener("input", function () {
  const searchText = this.value.toLowerCase();
  helmetCards.forEach((card) => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    if (name.includes(searchText)) {
      card.style.display = "block";
      card.onclick = function () {
        helmetPreviewImage.src = card.querySelector("img").src;
        helmetPreviewContainer.style.display = "flex";
      };
    } else {
      card.style.display = "none";
    }
  });
});


// CLICK TO OPEN (Bike or Helmet Info)

cards.forEach((card) => {
  card.addEventListener("click", () => {

    // Close other cards
    cards.forEach((c) => {
      if (c !== card) c.classList.remove("open");
    });

    // Toggle clicked card

    card.classList.toggle("open");
  });
});