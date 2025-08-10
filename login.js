/*document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const message = document.getElementById("loginMessage");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();

    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });

      const msg = await res.text();
      message.textContent = msg;

      if (res.ok) {
        window.location.href = "home.html";
      } else {
        message.style.color = "red";
      }
    } catch (err) {
      message.textContent = "❌ Login error: " + err.message;
      message.style.color = "red";
    }
  });
});
*/
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const message = document.getElementById("loginMessage");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = form.elements["email"].value.trim();
    const name = form.elements["name"].value.trim(); // Optional for login

    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }) // Only send email for login
      });

      const data = await response.json(); // Changed to json()

      if (response.ok) {
        // Store user data before redirect
        localStorage.setItem("user", JSON.stringify(data.user));
        window.location.href = "home.html";
      } else {
        message.textContent = data.error || "Login failed";
        message.style.color = "red";
      }
    } catch (err) {
      message.textContent = "❌ Network error. Please try again.";
      message.style.color = "red";
      console.error("Login error:", err);
    }
  });
});