// Animasi counter
function animateCounter(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.textContent = value;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// Inisialisasi counter saat section terlihat
const counterSection = document.querySelector(".stats-container");
const countersInitialized = { santri: false, pengasuh: false, tahun: false };

// Fungsi untuk memeriksa apakah elemen ada di viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <=
      (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Fungsi untuk menangani scroll
function handleScroll() {
  // Animasi fade-in
  const fadeElements = document.querySelectorAll(".fade-in");
  fadeElements.forEach((el) => {
    if (isInViewport(el)) {
      el.classList.add("appear");
    }
  });

  // Animasi counter
  if (isInViewport(counterSection) && !countersInitialized.santri) {
    animateCounter(document.getElementById("santri-counter"), 0, 35, 2000);
    animateCounter(document.getElementById("pengasuh-counter"), 0, 8, 2000);
    animateCounter(document.getElementById("tahun-counter"), 0, 2013, 2000);
    countersInitialized.santri = true;
    countersInitialized.pengasuh = true;
    countersInitialized.tahun = true;
  }

  // Animasi navbar saat scroll
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.classList.add("shadow-sm");
    navbar.style.padding = "10px 0";
  } else {
    navbar.classList.remove("shadow-sm");
    navbar.style.padding = "15px 0";
  }
}

// Smooth scroll untuk navigasi
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });

      // Update active nav link
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.remove("active");
      });
      this.classList.add("active");
    }
  });
});

// Inisialisasi saat halaman dimuat
window.addEventListener("load", () => {
  handleScroll();

  // Tambahkan active class ke nav link home saat halaman dimuat
  document.querySelector('.nav-link[href="#home"]').classList.add("active");
});

// Event listener untuk scroll
window.addEventListener("scroll", handleScroll);

// Animasi floating untuk beberapa elemen
const floatingElements = document.querySelectorAll(".floating");
floatingElements.forEach((el) => {
  el.style.animationDelay = `${Math.random() * 2}s`;
});

const galleryItems = document.querySelectorAll(".gallery-item");
const modal = document.getElementById("galleryModal");
const modalImage = document.getElementById("modalImage");
const closeButton = document.querySelector(".close-button");
const prevButton = document.querySelector(".prev-button");
const nextButton = document.querySelector(".next-button");
const modalDescription = document.getElementById("modalDescription");
const gallerySection = document.querySelector(".gallery-section");
let currentIndex = 0;
const descriptions = Array.from(galleryItems).map(
  (item) => item.dataset.description
);
const imageSources = Array.from(galleryItems).map(
  (item) => item.querySelector("img").src
);

function openModal(index) {
  currentIndex = index;
  modalImage.src = imageSources[currentIndex];
  modalDescription.textContent = descriptions[currentIndex];
  modal.style.display =
    "flex"; /* Mengubah dari block menjadi flex untuk centering */
  modal.style.justifyContent = "center";
  modal.style.alignItems = "center";
  document.body.style.overflow =
    "hidden"; /* Mencegah scrolling saat modal terbuka */
}

function closeModal() {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

function nextImage() {
  currentIndex = (currentIndex + 1) % galleryItems.length;
  modalImage.src = imageSources[currentIndex];
  modalDescription.textContent = descriptions[currentIndex];
}

function prevImage() {
  currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
  modalImage.src = imageSources[currentIndex];
  modalDescription.textContent = descriptions[currentIndex];
}

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    openModal(index);
  });
});

closeButton.addEventListener("click", closeModal);
nextButton.addEventListener("click", nextImage);
prevButton.addEventListener("click", prevImage);

// Tutup modal jika area di luar modal diklik
window.addEventListener("click", (event) => {
  if (event.target == modal) {
    closeModal();
  }
});
