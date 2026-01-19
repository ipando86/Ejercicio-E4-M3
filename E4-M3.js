
//Captura de datos
const nombre = prompt("Ingresa tu nombre:");
const apeliido = prompt("Ingresa tu apellido:");

//Procesamiento de los datos

const incialNombre = nombre.charAt(0).toLocaleLowerCase();
const fragmentoApellido = apeliido.slice(0, 3).toLocaleLowerCase();

//Generacion del numero aleatorio

const numeroAleatorio = Math.floor(Math.random() * 90) + 10;

// Ensamblaje y salida por consola
const nombreUsuario = incialNombre + fragmentoApellido + numeroAleatorio

console.log(`¡Bienvenido! Tu nuevo nombre de usuario es: ${nombreUsuario}`);
