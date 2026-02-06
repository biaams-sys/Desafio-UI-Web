document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    })
      .then(res => res.json())
      .then(data => {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data));
        window.location.href = "index.html";
      })
      .catch(err => console.error("Erro no login:", err));
  });
});

document.addEventListener("DOMContentLoaded", () => {

  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "login.html";
    return;
  }

  const postsContainer = document.getElementById("postsContainer");
  const searchInput = document.getElementById("search");
  const logoutBtn = document.getElementById("logout-btn");

  const modal = document.getElementById("postModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModal");

  let posts = [];

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "login.html";
  });

  closeModalBtn.addEventListener("click", () => modal.style.display = "none");
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  fetch("https://jsonplaceholder.typicode.com/posts")
    .then(res => res.json())
    .then(data => {
      posts = data;
      renderPosts(posts);
    })
    .catch(err => console.error("Erro ao carregar posts:", err));


  function renderPosts(list) {
    postsContainer.innerHTML = "";
    list.forEach(post => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body.substring(0, 80)}...</p>
      `;

      card.addEventListener("click", () => openModal(post));
      postsContainer.appendChild(card);
    });
  }


  function openModal(post) {
    modalTitle.textContent = post.title;
    modalBody.textContent = post.body;
    modal.style.display = "flex";
  }

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const filteredPosts = posts.filter(p => p.title.toLowerCase().includes(query));
    renderPosts(filteredPosts);
  });

});
