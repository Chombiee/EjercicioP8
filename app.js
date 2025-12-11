// Función expresiva para contar vocales en una palabra o cadena
const contarVocales = function (cadena) {
    const vocales = ["a", "e", "i", "o", "u"];
    let contador = 0;

    for (let i = 0; i < cadena.length; i++) {
        let letra = cadena[i].toLowerCase();

        if (vocales.includes(letra)) {
            contador++;
        }
    }
    return contador;
};

// Pedir cuántas palabras ingresará el usuario
let cantidad = parseInt(prompt("¿Cuántas palabras deseas ingresar?"));

// Validar número
while (isNaN(cantidad) || cantidad <= 0) {
    cantidad = parseInt(prompt("Ingresa un número válido de palabras:"));
}

// Crear array para guardar palabras
let palabras = [];

// Solicitar cada palabra
for (let i = 0; i < cantidad; i++) {
    let palabra = prompt(`Ingresa la palabra ${i + 1}:`);
    palabras.push(palabra);
}

// Unir palabras sin espacios
let cadenaUnida = palabras.join("");

// Contar vocales
let totalVocales = contarVocales(cadenaUnida);

// Mostrar en consola y alerta
console.log("Palabras ingresadas:", palabras);
console.log("Total de vocales:", totalVocales);

alert(`El total de vocales es: ${totalVocales}`);

// Insertar en HTML
document.getElementById("resultado").innerHTML = `
    <p><strong>Palabras ingresadas:</strong></p>
    <ul>
        ${palabras.map(p => `<li>${p}</li>`).join("")}
    </ul>

    <p>Total de palabras: <strong>${cantidad}</strong></p>
    <p>Total de vocales encontradas: <strong>${totalVocales}</strong></p>
`;
