import Cl_Jugador from "./Cl_Jugador.js";
import Cl_Juego from "./Cl_Juego.js";

const jugador1: Cl_Jugador = new Cl_Jugador("Juan", 1, 5, 2);
const jugador2: Cl_Jugador = new Cl_Jugador("Jose", 12, 1, 1);
const jugador3: Cl_Jugador = new Cl_Jugador("Rosa", 10, 9, 8);

const juego: Cl_Juego = new Cl_Juego();
juego.procesarJugador(jugador1);
juego.procesarJugador(jugador2);
juego.procesarJugador(jugador3);

const salida: HTMLElement | null = document.getElementById("salida");
if (salida !== null) {
    salida.innerHTML = `Puntuaciones de los jugadores:<br>
    ${jugador1.nombre}: ${jugador1.puntuacion()} puntos<br>
    ${jugador2.nombre}: ${jugador2.puntuacion()} puntos<br>
    ${jugador3.nombre}: ${jugador3.puntuacion()} puntos<br><br>
    El ganador es ${juego.nombreGanador()}<br>
    Hay un ${juego.porcentajeMenos10Pts()}% de jugadores con menos de 10 puntos.`;
}
else {
    console.error("La información ingresada no es valida.");
}