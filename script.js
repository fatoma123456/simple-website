const quotes = [
  { text: "لا تؤجل عمل اليوم إلى الغد.", category: "نصيحة" },
  { text: "العلم نور والجهل ظلام.", category: "حكمة" },
  { text: "الوقت كالسيف إن لم تقطعه قطعك.", category: "تحفيز" },
  { text: "ابتسم، فابتسامتك في وجه أخيك صدقة.", category: "إيجابية" },
  { text: "كن التغيير الذي تريد أن تراه في العالم.", category: "إلهام" },
  { text: "القناعة كنز لا يفنى.", category: "حكمة" },
  { text: "من جد وجد ومن زرع حصد.", category: "تحفيز" },
  { text: "لا يأس مع الحياة ولا حياة مع اليأس.", category: "أمل" },
  {
    text: "اعمل لدنياك كأنك تعيش أبداً، واعمل لآخرتك كأنك تموت غداً.",
    category: "حكمة",
  },
  { text: "الكلمة الطيبة صدقة.", category: "أخلاق" },
  { text: "عامل الناس كما تحب أن يعاملوك.", category: "أخلاق" },
  { text: "السعادة ليست بشيء جاهز، إنها تأتي من أفعالك.", category: "سعادة" },
];

const colors = [
  { bg: "#6c5ce7", accent: "#a29bfe" }, // Purple
  { bg: "#00b894", accent: "#55efc4" }, // Green
  { bg: "#0984e3", accent: "#74b9ff" }, // Blue
  { bg: "#e17055", accent: "#fab1a0" }, // Orange
  { bg: "#d63031", accent: "#ff7675" }, // Red
  { bg: "#e84393", accent: "#fd79a8" }, // Pink
  { bg: "#fdcb6e", accent: "#ffeaa7" }, // Yellow
  { bg: "#2d3436", accent: "#636e72" }, // Dark
];

const quoteText = document.getElementById("quote-text");
const quoteCategory = document.getElementById("quote-category");
const newQuoteBtn = document.getElementById("new-quote-btn");
const root = document.documentElement;

let currentQuoteIndex = -1;
let currentColorIndex = -1;

function getRandomIndex(max, currentIndex) {
  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * max);
  } while (newIndex === currentIndex); // Avoid repeating the same item immediately
  return newIndex;
}

function updateTheme(colorIndex) {
  const theme = colors[colorIndex];
  document.body.style.backgroundColor = theme.bg;

  // Update button hover color via CSS variable if needed, or JS
  // We can set a custom property for the current primary color
  root.style.setProperty("--primary-color", theme.bg);
}

function showRandomQuote() {
  // Get random indices
  const quoteIndex = getRandomIndex(quotes.length, currentQuoteIndex);
  const colorIndex = getRandomIndex(colors.length, currentColorIndex);

  currentQuoteIndex = quoteIndex;
  currentColorIndex = colorIndex;

  const quote = quotes[quoteIndex];

  // Animate Text Out
  quoteText.classList.remove("fade-in");
  quoteCategory.classList.remove("fade-in");

  // Tiny delay to restart animation
  void quoteText.offsetWidth; // trigger reflow

  quoteText.innerText = `"${quote.text}"`;
  quoteCategory.innerText = quote.category;

  // Animate Text In
  quoteText.classList.add("fade-in");
  quoteCategory.classList.add("fade-in");

  // Update Theme
  updateTheme(colorIndex);
}

// Event Listeners
newQuoteBtn.addEventListener("click", showRandomQuote);

// Initial Load
document.addEventListener("DOMContentLoaded", showRandomQuote);
