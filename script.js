const API_URL = "https://dummyjson.com/quotes/random";

const elements = {
  text: document.getElementById("quote-text"),
  author: document.getElementById("quote-author"),
  btn: document.getElementById("btn"),
  error: document.getElementById("error")
};

const updateUI = (text, author) => {
  elements.text.textContent = text;
  elements.author.textContent = author ? `— ${author}` : "— Unknown";
};

const toggleLoading = (isLoading) => {
  elements.btn.disabled = isLoading;
  elements.btn.textContent = isLoading ? "Loading..." : "Generate Quote";
  if (isLoading) {
    elements.error.classList.remove("visible");
  }
};

async function loadQuote() {
  toggleLoading(true);

  try {
    const res = await fetch(`${API_URL}?t=${Date.now()}`);
    
    if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

    const data = await res.json();

    if (!data.quote) throw new Error("Invalid data format");

    updateUI(data.quote, data.author);

  } catch (err) {
    console.error(err);
    elements.error.textContent = "Failed to load quote. Please try again.";
    elements.error.classList.add("visible");
    updateUI("...", "");
  } finally {
    toggleLoading(false);
  }
}

elements.btn.addEventListener("click", loadQuote);
loadQuote();