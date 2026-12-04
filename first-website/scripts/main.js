const miImagen = document.querySelector("img");

miImagen.addEventListener("click", () => {
  const mySrc = miImagen.getAttribute("src");
  if (mySrc === "images/2026_07_25_11_48_wpp.jpg") {
    miImagen.setAttribute("src", "images/2026_01_02_13_19_celia_wpp.jpg");
  } else {
    miImagen.setAttribute("src", "images/2026_07_25_11_48_wpp.jpg");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const miNombre = prompt("Porfa ingrresá tu nombre.");
  if (!miNombre) {
    setUserName();
  } else {
    localStorage.setItem("nombre", miNombre);
    myHeading.textContent = `Espero que te guste la foto de Piriápolis en mi cumple, ${miNombre}`;
  }
}

if (!localStorage.getItem("nombre")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("nombre");
  myHeading.textContent = `Espero que te guste la foto de Piriápolis en mi cumple, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});