
let nombreProducto = "   teclado gamer   ";
let precio = 120000;                      
let cantidad = 2;          
let descuento = 10000;                
let disponible = true;       


function calcularSubtotal(precioUnidad, cant) {
    return precioUnidad * cant;
}

function calcularTotal(sub, desc) {
    return sub - desc;
}

let subtotal = calcularSubtotal(precio, cantidad);
let total = calcularTotal(subtotal, descuento);

let nombreLimpio = nombreProducto.trim();
let nombreMayusculas = nombreLimpio.toUpperCase();
let contienePalabraClave = nombreLimpio.toLowerCase().includes("gamer");
let categorias = ["Periféricos", "Gaming", "Tecnología", "Computación"];

const producto = {
    nombre: nombreMayusculas,
    precio: precio,
    cantidad: cantidad,
    disponible: disponible,
    categorias: categorias
};

console.log("============= RESUMEN DE COMPRA =============");
console.log("Producto: " + producto.nombre);
console.log("Precio unitario: " + producto.precio);
console.log("Cantidad: " + producto.cantidad);
console.log("Subtotal: " + subtotal);
console.log("Descuento: " + descuento);
console.log("Total a pagar: " + total);
console.log("Producto disponible: " + producto.disponible);
console.log("Contiene palabra clave gamer: " + contienePalabraClave);
console.log("Categoría principal: " + producto.categorias[0]);
console.log("Total de categorías asociadas: " + producto.categorias.length);
console.log("=============================================");

// Mini reto adicional
if (total >= 200000 && producto.disponible === true) {
    console.log("🎉 ¡Aplica envío gratis!");
} else {
    console.log("No aplica para envío gratis.");
}