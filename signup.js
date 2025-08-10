/*document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("insertForm");
  const message = document.getElementById("message");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();

    if (!name || !email) {
      message.textContent = "❌ Please enter both name and email.";
      message.style.color = "red";
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
      });

      const text = await response.text();

      if (response.ok) {
        message.textContent = text;
        message.style.color = "green";
        form.reset();
      } else {
        message.textContent = text;
        message.style.color = "red";
      }
    } catch (error) {
      console.error("❌ Error submitting form:", error);
      message.textContent = "❌ Something went wrong. Check the console.";
      message.style.color = "red";
    }
  });
});*/
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("insertForm");
  const message = document.getElementById("message");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();

    if (!name || !email) {
      message.textContent = "❌ Please enter both name and email.";
      message.style.color = "red";
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/sigmp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
      });

      const text = await response.text();

      if (response.ok) {
        message.textContent = text;
        message.style.color = "green";
        form.reset();
      } else {
        message.textContent = text;
        message.style.color = "red";
      }
    } catch (error) {
      console.error("❌ Error submitting form:", error);
      message.textContent = "❌ Something went wrong. Check the console.";
      message.style.color = "red";
    }
  });
});

