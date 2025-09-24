import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
 let sustantivos = ["La tormenta eléctrica", "Mi aplicación de notas", "El autobus"];
 let acciones = ["causó un apagón", "borró mi contenido","no pude llegar a la reunión"];
 let evitar = ["no pude terminar le proyecto", "perdí los datos", "no pude llegar a la reunión a tiempo"];
 let cuando = ["antes de la fecha de entrega", "justo cuando iba a revisarlo", "la mañana del evento"];


let parte1 = mathfloor(math.random() * sustantivos.length);
let parte2 = mathfloor(math.random() * acciones.length);
let parte3 = mathfloor(math.random() * evitar.length);
let parte4 = mathfloor(math.random() * cuando.length);

document.querySelector("#excusas").innerHTML = sustantivos[parte1] + acciones[parte2] + evitar[parte3] + cuando [parte4];
};
