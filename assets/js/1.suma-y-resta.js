let resultado;

function suma() {
  let num1 = parseInt(prompt('Ingrese un numero'));
  let num2 = parseInt(prompt('Ingrese otro número'));

  resultado = num1 + num2;
  return resultado;
}

function resta() {
  let num1 = parseInt(prompt('Ingrese un numero'));
  let num2 = parseInt(prompt('Ingrese otro número'));

  resultado = num1 - num2;
  return resultado;
}

document.write(`El resultado de la suma es: ${suma()}`);

document.write(`El resultado de la resta es: ${resta()}`);
