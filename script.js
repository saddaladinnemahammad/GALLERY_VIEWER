const thumbnails = document.getElementById("thumbnails");
const modal = document.getElementById("modal");
const modalImage = document.getElementById("modalImage");
const closeBtn = document.getElementById("closeBtn");

// Sample image URLs (you can replace these)
const images = [
  "https://picsum.photos/id/1015/600/400",
  "https://picsum.photos/id/1020/600/400",
  "https://picsum.photos/id/1021/600/400",
  "https://picsum.photos/id/1024/600/400",
  "https://picsum.photos/id/1027/600/400",
  "https://picsum.photos/id/1035/600/400"
];

let currentIndex = 0;
let autoSlideInterval;

// Load thumbnails
images.forEach((src, index) => {
  const img = document.createElement("img");
  img.src = src;
  img.alt = `Image ${index + 1}`;
  img.onclick = () => openModal(index);
  thumbnails.appendChild(img);
});

function openModal(index) {
  currentIndex = index;
  modalImage.src = images[currentIndex];
  modal.style.display = "flex";
  startAutoSlide();
}

function closeModal() {
  modal.style.display = "none";
  clearInterval(autoSlideInterval);
}

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    modalImage.src = images[currentIndex];
  }, 3000); // Change image every 3 seconds
}

closeBtn.onclick = closeModal;

// Close modal when clicking outside the image
modal.onclick = (e) => {
  if (e.target === modal) closeModal();
};