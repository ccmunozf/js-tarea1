let precio = 400000;

// Seleccionamos los textos donde se muestran los valores
let precioSpan = document.querySelector(".precio-inicial");
let cantidadSpan = document.querySelector(".cantidad");
let totalSpan = document.querySelector(".valor-total");


precioSpan.innerHTML = precio;


let cantidad = 0;

// Seleccionamos ambos botones
let incremento = document.querySelector(".incremento");
let decremento = document.querySelector(".decremento");

// BOTÓN MAS
incremento.addEventListener("click", function() {
    cantidad = cantidad + 1; // 
    cantidadSpan.innerHTML = cantidad; 
    totalSpan.innerHTML = cantidad * precio; 
}); 

// BOTÓN MENOS 
decremento.addEventListener("click", function() {
    
    if (cantidad > 0) {
        cantidad = cantidad - 1; 
        cantidadSpan.innerHTML = cantidad; d
        totalSpan.innerHTML = cantidad * precio; 
    }
});