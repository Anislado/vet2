// PROTEGER SESIÓN
if (!localStorage.getItem("sesion")) {
    window.location.href = "login.html";
}

let tabla = document.getElementById("tabla");
let contador = 1;

// Agregar fila editable
function agregarFila(datos = []) {
    let fila = tabla.insertRow();
    fila.insertCell().textContent = contador++;

    for (let i = 0; i < 6; i++) {
        let c = fila.insertCell();
        c.contentEditable = true;
        c.textContent = datos[i] || "";
    }
}

// Guardar datos en localStorage
function guardar() {
    let datos = [];

    for (let i = 1; i < tabla.rows.length; i++) {
        let fila = [];
        for (let j = 1; j < 7; j++) {
            fila.push(tabla.rows[i].cells[j].innerText);
        }
        datos.push(fila);
    }

    localStorage.setItem("cirugias", JSON.stringify(datos));
    alert("Datos guardados");
}

// Cargar datos guardados
function cargar() {
    let datos = JSON.parse(localStorage.getItem("cirugias")) || [];
    datos.forEach(f => agregarFila(f));
}

// Cerrar sesión
function logout() {
    localStorage.removeItem("sesion");
    window.location.href = "login.html";
}

// Inicialización
cargar();

// Mostrar filas vacías tipo Excel si no hay datos
if (tabla.rows.length === 1) {
    for (let i = 0; i < 10; i++) {
        agregarFila();
    }
}
