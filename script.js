// LOGIN
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user && pass) {
    document.getElementById("login").style.display = "none";
    document.getElementById("app").style.display = "block";

    document.getElementById("name").innerText = user;
    document.getElementById("nickname").innerText = "@" + user;
  } else {
    alert("Completa los datos");
  }
}

// CAMBIAR TEMA
function changeTheme() {
  document.body.classList.toggle("dark");
}

// CAMBIAR NOMBRE Y APODO
function changeName() {
  let newName = prompt("Nuevo nombre:");
  let newNick = prompt("Nuevo apodo:");

  if (newName) {
    document.getElementById("name").innerText = newName;
  }

  if (newNick) {
    document.getElementById("nickname").innerText = newNick;
  }
}

// CAMBIAR FOTO
function changePhoto(event) {
  let reader = new FileReader();

  reader.onload = function () {
    document.getElementById("profilePic").src = reader.result;
  };

  reader.readAsDataURL(event.target.files[0]);
}

// LISTA DE COMIDA
let foods = [
  { name: "Pizza", img: "https://source.unsplash.com/200x200/?pizza" },
  { name: "Hamburguesa", img: "https://source.unsplash.com/200x200/?burger" },
  { name: "Sushi", img: "https://source.unsplash.com/200x200/?sushi" },
  { name: "Tacos", img: "https://source.unsplash.com/200x200/?tacos" },
  { name: "Ensalada", img: "https://source.unsplash.com/200x200/?salad" }
];

let container = document.getElementById("foodList");

foods.forEach(food => {
  let card = document.createElement("div");
  card.className = "card fade";

  card.innerHTML = `
    <img src="${food.img}" width="100%">
    <h3>${food.name}</h3>
  `;

  container.appendChild(card);
});