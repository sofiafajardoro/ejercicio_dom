// 1. REPETIR
function repetir() {
    let palabra = document.getElementById("palabra").value;
    let cantidad = document.getElementById("cantidad").value;
    let resultado = "";

    for (let i = 0; i < cantidad; i++) {
        resultado += palabra + " ";
    }

    document.getElementById("resultadoRepetir").textContent = resultado;
}

// 2. APLICAR COLOR
function aplicarColor() {
    let color = document.getElementById("color").value;
    let texto = document.getElementById("textoColor");

    texto.style.backgroundColor = color;
}

// 3. CALCULAR
function calcular() {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);

    let suma = n1 + n2;
    let resta = n1 - n2;
    let multiplicacion = n1 * n2;
    let division = n1 / n2;

    let total = suma + resta + multiplicacion + division;

    let resultado = `
    <p>${n1} + ${n2} = ${suma}</p>
    <p>${n1} - ${n2} = ${resta}</p>
    <p>${n1} * ${n2} = ${multiplicacion}</p>
    <p>${n1} / ${n2} = ${division}</p>
    <p>La suma de los resultados es ${total}</p>
  `;

    document.getElementById("resultadoCalculo").innerHTML = resultado;
}

// 4. INVERTIR
function invertir() {
    let texto = document.getElementById("textoInvertir").value;
    let invertido = texto.split("").reverse().join("");

    document.getElementById("resultadoInvertir").textContent = invertido;
}
