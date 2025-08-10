document.addEventListener("DOMContentLoaded", () => {
  const uploadForm = document.getElementById("uploadForm");
  const statusMessage = document.getElementById("statusMessage");

  if (uploadForm) {
    uploadForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(uploadForm);

      try {
        const res = await fetch("http://localhost:3000/upload", {
          method: "POST",
          body: formData
        });

        const msg = await res.text();

        if (res.ok) {
          showStatus(msg, "green");
          uploadForm.reset();
        } else {
          showStatus("❌ Upload failed: " + msg, "red");
        }

        console.log("Server Response:", msg);
      } catch (err) {
        showStatus("❌ Error: " + err.message, "red");
      }
    });

    function showStatus(message, color) {
      statusMessage.textContent = message;
      statusMessage.style.color = color;
    }
  }
});