let quotes = [
  "Be yourself; everyone else is already taken.",
  "So many books, so little time.",
  "A room without books is like a body without a soul.",
  "You only live once, but if you do it right, once is enough.",
  "In three words I can sum up everything I've learned about life: it goes on.",
  "If you tell the truth, you don't have to remember anything.",
  "Always forgive your enemies; nothing annoys them so much.",
  "We accept the love we think we deserve.",
  "It is better to be hated for what you are than to be loved for what you are not."
];

let lastIndex = -1;

function newQuote() {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (randomIndex === lastIndex);

  lastIndex = randomIndex;

  let quoteEl = document.getElementById("quote");   
  quoteEl.classList.remove("show");
  setTimeout(() => {
    quoteEl.innerText = quotes[randomIndex];
    quoteEl.classList.add("show");
  }, 100);
}
window.onload = newQuote;
