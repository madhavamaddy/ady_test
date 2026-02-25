const API_URL = "http://localhost:5000/api/users";

const form = document.getElementById("userForm");
const userList = document.getElementById("userList");
const searchInput = document.getElementById("search");
const userIdInput = document.getElementById("userId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");

async function getUsers(url = API_URL) {
  const res = await fetch(url);
  const users = await res.json();

  userList.innerHTML = "";

  users.forEach((user) => {
    const li = document.createElement("li");

    li.innerHTML = `
        <strong>${user.name}</strong> (${user.email}) - Age: ${user.age || "-"}
        <br><br>
        <button class="btn-edit" onclick="editUser('${user._id}')">Edit</button>
        <button class="btn-delete" onclick="deleteUser('${user._id}')">Delete</button>
      `;

    userList.appendChild(li);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const userData = {
    name: nameInput.value,
    email: emailInput.value,
    age: ageInput.value,
  };

  const id = userIdInput.value;

  if (id) {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
  } else {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
  }

  form.reset();
  userIdInput.value = "";
  getUsers();
});

async function editUser(id) {
  const res = await fetch(`${API_URL}/${id}`);
  const user = await res.json();

  userIdInput.value = user._id;
  nameInput.value = user.name;
  emailInput.value = user.email;
  ageInput.value = user.age;
}

async function deleteUser(id) {
  if (!confirm("Are you sure?")) return;

  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  getUsers();
}

searchInput.addEventListener("keyup", () => {
  const keyword = searchInput.value.trim();

  if (keyword === "") {
    getUsers();
  } else {
    getUsers(`${API_URL}/search?keyword=${keyword}`);
  }
});

getUsers();
