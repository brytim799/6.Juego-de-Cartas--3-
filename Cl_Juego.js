export default class Cl_Juego {
    constructor() {
        this._cnMenos10Pts = 0;
        this._cnJugadores = 0;
        this._mayorPuntuacion = 0;
        this._ganador = "";
    }
    procesarJugador(jugador) {
        this._cnJugadores++;
        if (jugador.puntuacion() < 10) {
            this._cnMenos10Pts++;
        }
        if (jugador.puntuacion() > this._mayorPuntuacion) {
            this._mayorPuntuacion = jugador.puntuacion();
            this._ganador = jugador.nombre;
        }
    }
    nombreGanador() {
        return this._ganador;
    }
    porcentajeMenos10Pts() {
        return (this._cnMenos10Pts / this._cnJugadores) * 100;
    }
}
