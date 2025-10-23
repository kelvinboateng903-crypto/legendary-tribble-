
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle && menuToggle.addEventListener('click', ()=> mainNav.classList.toggle('open'));

// Open WhatsApp with prefilled message when clicking add-to-cart (or buy) buttons
function openWhatsApp(productId, productName, productPrice) {
    const number = '+2349112126597'.replace('+','');
    const msg = `Hello Precious Gems, I’d like to order Product #${productId} — "${productName}" priced at ₦${productPrice.toLocaleString()}.`;
    const url = 'https://wa.me/' + number + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank');
}

// Attach event listeners to buttons (if elements are present)
document.addEventListener('click', function(e) {
    const t = e.target;
    if (t.matches('.add-to-whatsapp')){
        const id = t.dataset.id;
        const name = t.dataset.name;
        const price = Number(t.dataset.price);
        openWhatsApp(id, name, price);
    }
});


// --- Fixed Slider Script ---
document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".slide");
  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.style.display = i === index ? "block" : "none";
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  if (slides.length > 0) {
    showSlide(currentIndex);
    setInterval(nextSlide, 3000); // Change slide every 3 seconds
  }
});


// --- Add to Cart button alert ---
document.addEventListener("DOMContentLoaded", function() {
  const cartButtons = document.querySelectorAll(".add-cart");
  cartButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Product added to cart!");
    });
  });
});
