const filterButtons = document.querySelectorAll(".filter-btn");
const noteCards = document.querySelectorAll(".note-card");
const views = document.querySelectorAll(".view");
const pageText = document.getElementById("pageText");
const checkForm = document.getElementById("checkForm");
const scoreOut = document.getElementById("scoreOut");

let slideIndex = 0;

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    const selected = this.getAttribute("data-topic");
    for (let j = 0; j < noteCards.length; j++) {
      const cardTopic = noteCards[j].getAttribute("data-topic");
      if (selected === "all" || selected === cardTopic) {
        noteCards[j].style.display = "block";
      } else {
        noteCards[j].style.display = "none";
      }
    }
  });
}

function updateView(index) {
  for (let i = 0; i < views.length; i++) {
    views[i].classList.remove("active");
  }
  views[index].classList.add("active");
  pageText.textContent = (index + 1) + " / " + views.length;
}

document.getElementById("backSlide").addEventListener("click", function () {
  slideIndex = (slideIndex - 1 + views.length) % views.length;
  updateView(slideIndex);
});

document.getElementById("nextSlide").addEventListener("click", function () {
  slideIndex = (slideIndex + 1) % views.length;
  updateView(slideIndex);
});

checkForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const boxes = document.querySelectorAll(".item-check");
  let total = 0;
  for (let i = 0; i < boxes.length; i++) {
    if (boxes[i].checked) {
      total = total + Number(boxes[i].value);
    }
  }
  scoreOut.textContent = "Mức hoàn thiện hiện tại: " + total + "%";
});
