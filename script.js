function mostrarIngredientes() {
  document.getElementById("ingredientes").classList.toggle("hidden");
}

const pasos = [
  "Precalentar el horno a 180°C",
  "Mezclar huevos y azúcar",
  "Agregar aceite y zanahoria rallada",
  "Incorporar harina, canela y polvo de hornear",
  "Verter en molde",
  "Hornear por 40 minutos",
  "Dejar enfriar y servir"
];

let indice = 0;

function siguientePaso() {
  if (indice < pasos.length) {
    document.getElementById("paso").innerText = pasos[indice];
    indice++;
    actualizarBarra();
  } else {
    document.getElementById("paso").innerText = "¡Receta completada! 🎉";
  }
}

function actualizarBarra() {
  let progreso = (indice / pasos.length) * 100;
  document.getElementById("barra").style.width = progreso + "%";
}

// 🔥 Receta base para 4 personas
const recetaBase = [
  { nombre: "Harina", cantidad: 2, unidad: "tazas" },
  { nombre: "Azúcar", cantidad: 2, unidad: "tazas" }, // ajustado para evitar decimales
  { nombre: "Zanahorias ralladas", cantidad: 3, unidad: "unidades" },
  { nombre: "Huevos", cantidad: 4, unidad: "unidades" },
  { nombre: "Aceite", cantidad: 1, unidad: "taza" },
  { nombre: "Canela", cantidad: 1, unidad: "cucharadita" },
  { nombre: "Polvo de hornear", cantidad: 1, unidad: "cucharadita" }
];

function calcular() {
  let personas = parseInt(document.getElementById("personas").value);

  if (personas > 0) {
    let factor = personas / 4;
    let resultadoHTML = "<strong>Ingredientes ajustados:</strong><ul>";

    recetaBase.forEach(ing => {
      // ✅ SIEMPRE número entero (sin decimales)
      let nuevaCantidad = Math.ceil(ing.cantidad * factor);
      resultadoHTML += `<li>${nuevaCantidad} ${ing.unidad} de ${ing.nombre}</li>`;
    });

    resultadoHTML += "</ul>";
    document.getElementById("resultado").innerHTML = resultadoHTML;

  } else {
    document.getElementById("resultado").innerText = "Ingresa un número válido";
  }
}