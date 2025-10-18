const pantalla = document.getElementById('pantalla');

function insertar(valor) {
  // Solo permitir números, punto decimal y operadores básicos
  if (/^[0-9+\-*/.]+$/.test(valor)) {
    pantalla.value += valor;
  }
}

function limpiar() {
  pantalla.value = '';
}

function borrar() {
  pantalla.value = pantalla.value.slice(0, -1);
}

function calcular() {
  try {
    // Validar división entre cero
    if (pantalla.value.includes('/0')) {
      alert('Error: no se puede dividir entre cero');
      return;
    }

    // Evaluar expresión matemática
    pantalla.value = eval(pantalla.value);
  } catch (error) {
    alert('Entrada no válida');
  }
}
