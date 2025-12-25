const form = document.getElementById('bookingForm');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  // Populate summary
  document.getElementById('summary-name').textContent = document.querySelector('input[name="name"]').value;
  document.getElementById('summary-email').textContent = document.querySelector('input[name="email"]').value;
  document.getElementById('summary-phone').textContent = document.querySelector('input[name="phone"]').value;
  document.getElementById('summary-destination').textContent = document.querySelector('select[name="destination"]').value;
  document.getElementById('summary-start').textContent = document.querySelector('input[name="start_date"]').value;
  document.getElementById('summary-end').textContent = document.querySelector('input[name="end_date"]').value;
  document.getElementById('summary-travelers').textContent = document.querySelector('input[name="travelers"]').value;
  document.getElementById('summary-message').textContent = document.querySelector('textarea[name="message"]').value;

  // Calculate price (example: $1000 per traveler)
  const travelers = parseInt(document.querySelector('input[name="travelers"]').value) || 0;
  const price = 1000 * travelers;
  document.getElementById('summary-price').textContent = price.toLocaleString();

  // Hide form, show summary
  document.getElementById('booking').style.display = 'none';
  document.getElementById('booking-summary').style.display = 'block';
});
function openModal(title) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("packageModal").style.display = "block";
}

function closeModal() {
  document.getElementById("packageModal").style.display = "none";
}
document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Booking received! A confirmation email will be sent shortly.");
});

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(section => {
    const windowHeight = window.innerHeight;
    const sectionTop = section.getBoundingClientRect().top;
    const revealPoint = 150;

    if (sectionTop < windowHeight - revealPoint) {
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // trigger on page load
document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  emailjs.sendForm(
    "YOUR_SERVICE_ID",
    "YOUR_TEMPLATE_ID",
    this
  ).then(() => {
    alert("Booking received! We will contact you shortly.");
    this.reset();
  }, (error) => {
    alert("Something went wrong. Please try again.");
    console.error(error);
  });
});
