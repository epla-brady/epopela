// Sends the contact form without leaving the page. Without JavaScript the form still posts normally.
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const sendButton = form.querySelector("button");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  sendButton.disabled = true;
  formStatus.textContent = "Sending…";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message);
    form.reset();
    formStatus.textContent = "Thank you. Your message has been sent.";
  } catch {
    formStatus.textContent = "Your message could not be sent. Please try again, or reach us on Instagram.";
  }
  sendButton.disabled = false;
});
