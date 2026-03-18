import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  let first = "A ";
  let feature = ["aburrido ", "arrugado ", "brilloso ", "sucio ", "encantador ", "peludo ", "ruidoso ", "picante ", "oloroso "];
  let who = ["niño ", "elefante ", "rinoceronte ", "bebe ", "cantante ", "vendedor ", "señorita ", "vecino "];
  let action = ["rapido ", "lento ", "gigante ", "pequeño ", "fuerte", "debil ", "me robó ", "me mojó "];
  let what = ["mi telefono ", "la pizza ", "mi ropa ", "mi computadora ", "mi taco ", "mi mochila ", "mi pelota ", "mi playera ", "mi zapato ", "mi libro "];
  let where = ["en el super", "en el zoologico", "en mi jardin", "en un charco", "en el lodo", "en el parque de diversiones", "en la taqueria"];

  function random(listas) {
    let indicerandom = Math.floor(Math.random() * listas.length);
    return listas[indicerandom]

  }

  document.querySelector("#excusa").innerHTML = first + random(feature) + random(who) + random(action) + random(what) + random(where);

}



