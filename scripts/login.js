document.addEventListener("DOMContentLoaded", () => {

  const token = localStorage.getItem("token");
  if (token) {
    window.location.href = "posts.html"; 
    return;
  }
  const form = document.getElementById("login-form");
  const errorMessage = document.getElementById("error-message");

  form.addEventListener("submit", async (event) => {
    event.preventDefault(); 

    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value.trim();

    errorMessage.textContent = "";

    try {

      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: usuario,
          password: senha
        })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Usuário ou senha inválidos");
      }

      const data = await res.json();

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));

      window.location.href = "posts.html";

    } catch (error) {
   
      errorMessage.textContent = error.message;
      errorMessage.style.color = "red";
    }
  });
});
