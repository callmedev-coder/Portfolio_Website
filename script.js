(function () {
  const form = document.getElementById("portfolio-contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const nameField = document.getElementById("name");
      const emailField = document.getElementById("email");
      const msgField = document.getElementById("message");
      if (nameField && emailField && msgField) {
        const nameVal = nameField.value.trim();
        const emailVal = emailField.value.trim();
        const msgVal = msgField.value.trim();
        if (!nameVal || !emailVal || !msgVal) {
          alert("⚠️ Please fill in all fields before sending.");
          return;
        }
        // Simple email pattern check (optional)
        if (!emailVal.includes("@") || !emailVal.includes(".")) {
          alert("📧 Please enter a valid email address.");
          return;
        }
        alert(
          `✨ Thanks ${nameVal}! Your message has been received.\n(This is a portfolio website — I'll get back to you soon.)`,
        );
        // Optionally clear fields after demo
        nameField.value = "";
        emailField.value = "";
        msgField.value = "";
      } else {
        alert("Form error. Please try again.");
      }
    });
  }
})();
