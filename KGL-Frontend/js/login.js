const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const response = await fetch("http://localhost:3000/api/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      message.innerText = "Login successful";

      // save token if returned
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      // redirect to dashboard
      window.location.href = "dashboard.html";
    } else {
      message.innerText = data.message;
    }
  } catch (error) {
    message.innerText = "Server error";
  }
});
