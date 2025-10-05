// Run JavaScript after page fully loads
document.addEventListener("DOMContentLoaded", () => {

  // Footer Year (auto update)
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Add to Cart Function
  window.addToCart = function(product) {
    alert(product + " has been added to your cart 🛒");
  };

  // Contact Form Submission
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        alert("Please fill all fields ❗");
        return;
      }

      alert(`Thank you, ${name}! Your message has been received ✅`);
      contactForm.reset();
    });
  }

});
