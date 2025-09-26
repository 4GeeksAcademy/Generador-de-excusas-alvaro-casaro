import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
 let sustantivos = ["la tormenta lluviosa ", "mi aplicación de notas ", "el coche mío "];
 let acciones = ["inundó el corral", "borró mi contenido","produjo que llegara a la reunión"];
 let evitar = [" y no pude terminar el proyecto", " y perdí mi documentación", " y no pude llegar a la reunión a tiempo"];
 let cuando = [" antes de la fecha límite", " justo cuando lo necesitaba", " la tarde del evento"];


let parte1 = Math.floor(Math.random() * sustantivos.length);
let parte2 = Math.floor(Math.random() * acciones.length);
let parte3 = Math.floor(Math.random() * evitar.length);
let parte4 = Math.floor(Math.random() * cuando.length);

document.querySelector("#excusas").innerHTML = sustantivos[parte1] + acciones[parte2] + evitar[parte3] + cuando [parte4];
};
