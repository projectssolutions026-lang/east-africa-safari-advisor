// Keep copyright year current automatically (2027 and beyond)
const yearEl = document.getElementById("copyright-year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Mobile navigation toggle
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Quote form -> opens prefilled WhatsApp message to 254706855633
const quoteForm = document.getElementById("quote-form");
const quoteFeedback = document.getElementById("quote-feedback");
if (quoteForm) {
  // Carry answers over from the planning tools
  const params = new URLSearchParams(window.location.search);
  const fields = quoteForm.elements;
  if (params.get("travelers")) fields.travelers.value = params.get("travelers");
  if (params.get("month")) fields.dates.value = params.get("month");
  if (params.get("notes")) fields.notes.value = params.get("notes");
  if (params.get("tier")) fields.budget.selectedIndex = Number(params.get("tier"));

  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(quoteForm);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const destination = String(data.get("destination") || "").trim();
    const dates = String(data.get("dates") || "").trim();
    const travelers = String(data.get("travelers") || "").trim();
    const budget = String(data.get("budget") || "").trim();
    const notes = String(data.get("notes") || "").trim();

    const msg = [
      "Hello East Africa Safari Advisor! I'd like 2 vetted operator quotes.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Destination(s): ${destination}`,
      dates ? `Preferred Dates: ${dates}` : null,
      travelers ? `Travellers: ${travelers}` : null,
      budget ? `Budget Range: ${budget}` : null,
      notes ? `Notes: ${notes}` : null
    ].filter(Boolean).join("\n");

    const waUrl = `https://wa.me/254706855633?text=${encodeURIComponent(msg)}`;
    if (quoteFeedback) {
      quoteFeedback.textContent = `Thanks, ${name}! Press send in WhatsApp to share your brief. `;
      const fallback = document.createElement("a");
      fallback.href = waUrl;
      fallback.target = "_blank";
      fallback.rel = "noopener noreferrer";
      fallback.textContent = "WhatsApp didn't open? Tap here.";
      quoteFeedback.append(fallback);
      quoteFeedback.classList.add("is-visible");
    }
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });
}
