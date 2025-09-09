import Jugador from "./Cl_Jugador";

export default class Cl_Juego {
    private _cnMenos10Pts: number = 0;
    private _cnJugadores: number = 0;
    private _mayorPuntuacion: number = 0;
    private _ganador: string = "";
    constructor() {}
    procesarJugador(jugador: Jugador): void {
        this._cnJugadores++;
        if (jugador.puntuacion() < 10) {
            this._cnMenos10Pts++;
        }
        if (jugador.puntuacion() > this._mayorPuntuacion) {
            this._mayorPuntuacion = jugador.puntuacion();
            this._ganador = jugador.nombre;
        }
    }
    nombreGanador(): string {
        return this._ganador;
    }
    porcentajeMenos10Pts(): number {
        return (this._cnMenos10Pts / this._cnJugadores) * 100;
    }

}