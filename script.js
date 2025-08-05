// ✅ To-Do App with Local Storage
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const task = taskInput.value.trim();
  if (task === "") return;

  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskInput.value = "";
  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  if (!taskList) return;

  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => {
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    };
    li.appendChild(del);
    taskList.appendChild(li);
  });
}

renderTasks(); // on load

// ✅ Product Filter & Sort
const products = [
  { name: "Smartphone", category: "tech", price: 400, rating: 4.5 },
  { name: "T-shirt", category: "fashion", price: 20, rating: 4.0 },
  { name: "Laptop", category: "tech", price: 800, rating: 4.8 },
  { name: "Jeans", category: "fashion", price: 50, rating: 3.9 }
];

function filterProducts() {
  let category = document.getElementById("categoryFilter").value;
  let sort = document.getElementById("sortFilter").value;

  let filtered = [...products];

  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  if (sort === "price") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  renderProductList(filtered);
}

function renderProductList(items) {
  const list = document.getElementById("productList");
  if (!list) return;

  list.innerHTML = "";
  items.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <h4>${p.name}</h4>
      <p>Category: ${p.category}</p>
      <p>Price: $${p.price}</p>
      <p>Rating: ${p.rating}</p>
    `;
    list.appendChild(card);
  });
}

filterProducts(); // on load
