// Referencias del DOM
const montoInput = document.getElementById('montoTotal');
const porcentajeRange = document.getElementById('porcentajePropina');
const porcetajeValor = document.getElementById('porcentajeValor');
const propinaMonto = document.getElementById('propinaMonto');
const totalPagar = document.getElementById('totalPagar');

// 1. Arrow function
// Funcion formateadora de monedas
const formatCurrency = (value) => {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
  }).format(value);
};

// Función envargada de calcular la propina
const calcularPropina = (monto, porcentaje) => {
  const propina = (monto * porcentaje) / 100;
  const total = monto + propina;

  return { propina, total };
};

// Una función que tome el monto y el porcentaje, calcule la propina y actualice la UI
const mostrarPropina = () => {
  // Obtener valores (convertir a número!)
  const monto = parseFloat(montoInput.value) || 0;
  const porcentaje = parseInt(porcentajeRange.value, 10);

  // Actualizar el valor del porcentaje para que sea visible
  porcetajeValor.textContent = porcentaje;

  // Cálculo
  /*
  {
    propina: 2000,
    total: 2200
  }
  
  resultado = { propina: 2000, total: 2200 }
  resultado.propina
  resultado.total

  { propina, total } = { propina: 2000, total: 2200 }
  */

  const { propina, total } = calcularPropina(monto, porcentaje);
  console.log(calcularPropina(monto, porcentaje));
  // Actualizar la interfaz con los resultados
  propinaMonto.textContent = formatCurrency(propina);
  totalPagar.textContent = formatCurrency(total);
};

// 2. Función anónima usada como Callback para manejar evento 'input'
montoInput.addEventListener('input', function () {
  // Cuando el monto cambie, llamaremos a la función de cálculo
  mostrarPropina();
});

porcentajeRange.addEventListener('input', function () {
  // Cuando el porcentaje de propina cambia, llamamos a la función de cálculo
  mostrarPropina();
});

// Ejecutar la función al cargar la página para mostrar valores iniciales
mostrarPropina();
