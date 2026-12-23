// --- Light and dark theme ---
// The page starts light. A student's own choice is remembered in their browser.
const themeButton = document.getElementById("theme-button");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "Use light theme" : "Use dark theme";
}

function readSavedTheme() {
  // Some browsers block saved data in private mode, so fall back to light.
  try {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

themeButton.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // The theme still changes; it just won't be remembered.
  }
});

setTheme(readSavedTheme());
themeButton.hidden = false;

// --- Showing one section at a time ---
// The part of the address after "#" says which section to show, so the
// browser's Back button and links to a single lesson both work.
const sections = [...document.querySelectorAll("main > section")];
const menu = document.getElementById("menu");
const menuLinks = menu.querySelectorAll("a");
const previousLink = document.getElementById("previous");
const nextLink = document.getElementById("next");

// One small marker per section, showing how far along the course you are.
const markers = sections.map(() => document.createElement("span"));
document.getElementById("markers").append(...markers);

function headingOf(section) {
  return section.querySelector("h2");
}

function updatePagerLink(link, section, label) {
  link.hidden = !section;
  if (section) {
    link.href = `#${section.id}`;
    link.textContent = `${label}: ${headingOf(section).textContent}`;
  }
}

function showCurrentSection() {
  const id = location.hash.slice(1);
  // An empty or unknown address shows the first section.
  const index = Math.max(0, sections.findIndex((section) => section.id === id));
  const current = sections[index];

  sections.forEach((section) => {
    section.hidden = section !== current;
  });
  markers.forEach((marker, position) => {
    marker.classList.toggle("current", position === index);
  });
  menuLinks.forEach((link) => {
    if (link.hash === `#${current.id}`) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  updatePagerLink(previousLink, sections[index - 1], "Previous");
  updatePagerLink(nextLink, sections[index + 1], "Next");
}

window.addEventListener("hashchange", () => {
  showCurrentSection();
  menu.open = false;
  window.scrollTo(0, 0);
  // Move keyboard and screen reader users to the new section's heading.
  const heading = headingOf(sections.find((section) => !section.hidden));
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
});

// Choosing the section already on screen should still close the menu.
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menu.open = false;
  }
});

showCurrentSection();
document.getElementById("pager").hidden = false;

// --- Final quiz ---
// Each question's correct answer is in its "data-answer" in index.html.
// Nothing is saved or sent: the score only exists on the page.
const quizForm = document.getElementById("quiz-form");
const questions = [...quizForm.querySelectorAll("fieldset")];
const quizScore = document.getElementById("quiz-score");
const quizMessage = document.getElementById("quiz-message");
const checkButton = document.getElementById("check-button");
const tryAgainButton = document.getElementById("try-again-button");

function chosenAnswer(question) {
  return question.querySelector("input:checked")?.value;
}

function showQuizAsMarked(marked) {
  questions.forEach((question) => {
    question.querySelector(".feedback").hidden = !marked;
    question.querySelectorAll("input").forEach((input) => {
      input.disabled = marked;
    });
  });
  quizScore.hidden = !marked;
  checkButton.hidden = marked;
  tryAgainButton.hidden = !marked;
}

quizForm.addEventListener("submit", (event) => {
  // Stop the browser from trying to send the form and reloading the page.
  event.preventDefault();

  const unanswered = questions.filter((question) => !chosenAnswer(question));
  if (unanswered.length > 0) {
    const numbers = unanswered.map((question) => questions.indexOf(question) + 1);
    quizMessage.textContent = `Please answer every question first. Still to do: ${numbers.join(", ")}.`;
    return;
  }

  let score = 0;
  questions.forEach((question) => {
    const correct = chosenAnswer(question) === question.dataset.answer;
    if (correct) {
      score += 1;
    }
    question.querySelector(".feedback").classList.toggle("correct", correct);
    question.querySelector(".result").textContent = correct ? "Correct." : "Not quite.";
  });
  showQuizAsMarked(true);
  quizMessage.textContent = "";
  quizScore.textContent = `You scored ${score} out of ${questions.length}. Read the explanation under each question.`;
  // Go back to the top of the quiz so students can read down from their score.
  quizScore.focus();
});

// The browser clears the chosen answers itself when the form is reset.
quizForm.addEventListener("reset", () => {
  showQuizAsMarked(false);
  quizMessage.textContent = "";
  questions[0].querySelector("input").focus();
});

checkButton.hidden = false;
