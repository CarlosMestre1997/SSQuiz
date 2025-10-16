// Wait until DOM is loaded (in case defer is missing)
document.addEventListener("DOMContentLoaded", () => {
  const quizForm = document.getElementById("quizForm");
  const questions = document.querySelectorAll(".question");
  const nextButtons = document.querySelectorAll(".nextBtn");
  const resultDiv = document.getElementById("quizResult");

  // NEXT BUTTONS
nextButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    const current = questions[index];
    const next = questions[index + 1];

    const radios = current.querySelectorAll("input[type='radio']");
    const isAnswered = Array.from(radios).some((input) => input.checked);
    if (!isAnswered) {
      alert("Please select an answer before continuing!");
      return;
    }

    // Add slide-out animation to current question
    current.classList.add("slide-out-left");

    // Wait for animation to finish before showing the next question
    setTimeout(() => {
      current.classList.remove("active", "slide-out-left");
      if (next) {
        next.classList.add("active", "slide-in-right");
        // Remove slide-in class after animation so it can replay later
        setTimeout(() => next.classList.remove("slide-in-right"), 400);
      }
    }, 400);
  });
});

    

  // FINAL SUBMIT HANDLER
  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Collect answers manually
    const answers = {
      morning: quizForm.morning.value,
      problems: quizForm.problems.value,
      vacation: quizForm.vacation.value,
      snacks: quizForm.snacks.value,
    };

    // Count veggies
    const counts = { Tomato: 0, Carrot: 0, Broccoli: 0, Potato: 0 };
    for (let key in answers) {
      counts[answers[key]]++;
    }

    // Find top veggie
    let topVeggie = "";
    let max = 0;
    for (let veggie in counts) {
      if (counts[veggie] > max) {
        max = counts[veggie];
        topVeggie = veggie;
      }
    }

    // Personality messages
    let message = "";
    let imageSrc = "";

    switch (topVeggie) {
      case "Tomato":
        imageSrc = './assets/tomato.gif';
        message = "You’re a Tomato — social, vibrant, and full of life!";
        break;
      case "Carrot":
        imageSrc = './assets/carrot.gif';
        message = "You’re a Carrot — focused, reliable, and energetic!";
        break;
      case "Broccoli":
        imageSrc = './assets/broccoli.gif';
        message = "You’re a Broccoli — calm, grounded, and thoughtful!";
        break;
      case "Potato":
        imageSrc = './assets/potato.gif';
        message = "You’re a Potato — cozy, loyal, and comforting!";
        break;
      default:
        message = "Please answer all questions to see your result!";
    }


    // Hide all questions and show result
    questions.forEach((q) => q.classList.remove("active"));
    resultDiv.textContent = message;
    const imageContainer = document.getElementById('resultImageContainer');
    const myImage = document.createElement('img');
    myImage.src = imageSrc;
    imageContainer.innerHTML = '';
    imageContainer.appendChild(myImage);
  });
});