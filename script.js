const slides = document.querySelectorAll(".slide");
const counter = document.getElementById("counter");
const themeBtn = document.getElementById("themeBtn");
const noteForm = document.getElementById("noteForm");
const msg = document.getElementById("msg");

let idx = 0;

function renderSlide() {
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
  }
  slides[idx].classList.add("active");
  counter.textContent = (idx + 1) + " / " + slides.length;
}

document.getElementById("prevBtn").addEventListener("click", function () {
  idx = (idx - 1 + slides.length) % slides.length;
  renderSlide();
});

document.getElementById("nextBtn").addEventListener("click", function () {
  idx = (idx + 1) % slides.length;
  renderSlide();
});

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});

noteForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const val = document.getElementById("nameInput").value.trim();
  msg.textContent = val ? "Cảm ơn " + val + " đã góp ý!" : "Hãy nhập tên trước khi gửi.";
  if (val) noteForm.reset();
});
