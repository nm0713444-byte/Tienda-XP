const assert = require('node:assert');
const {
    validarCorreo,
    validarContrasena
} = require('./validaciones');
const {calcularTotal} = require('./carrito')

// Pruebas del correo
assert.strictEqual(validarCorreo('usuario@gmail.com'), true);
assert.strictEqual(validarCorreo('usuariogmail.com'), false);

// Pruebas del carrito
assert.strictEqual(
    calcularTotal([
        { nombre: "Audífonos", precio: 450 },
        { nombre: "Teclado", precio: 650 }
    ]),
    1100
);

assert.strictEqual(calcularTotal([]), 0);

// Pruebas de contraseña
assert.strictEqual(validarContrasena('12345678'), true);
assert.strictEqual(validarContrasena('1234'), false);

console.log('¡Todas las pruebas pasaron!');