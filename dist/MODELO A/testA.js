"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TestA = void 0;
const vehiculo_1 = require("./vehiculo");
const hojaRuta_1 = require("./hojaRuta");
const detalle_1 = require("./detalle");
class TestA {
    static ejecutarTestA() {
        let output = "===== TEST A =====\n";
        const vehiculo = new vehiculo_1.Vehiculo("ABC123", "Toyota", "2016");
        const hojaRuta1 = new hojaRuta_1.HojaRuta(new Date(2025, 10, 10), 1);
        hojaRuta1.detalles.push(new detalle_1.Detalle(1000, 1100, 10, 15, 20, 30));
        hojaRuta1.detalles.push(new detalle_1.Detalle(1100, 1200, 22, 23, 5, 15));
        hojaRuta1.detalles.push(new detalle_1.Detalle(1200, 1350, 18, 21, 0, 35));
        const hojaRuta2 = new hojaRuta_1.HojaRuta(new Date(2025, 9, 15), 2);
        hojaRuta2.detalles.push(new detalle_1.Detalle(2000, 2100, 10, 15, 20, 30));
        hojaRuta2.detalles.push(new detalle_1.Detalle(2100, 2250, 10, 15, 20, 30));
        hojaRuta2.detalles.push(new detalle_1.Detalle(2250, 2400, 10, 15, 20, 30));
        const hojaRuta3 = new hojaRuta_1.HojaRuta(new Date(2025, 1, 15), 3);
        hojaRuta3.detalles.push(new detalle_1.Detalle(3000, 3150, 10, 15, 20, 30));
        hojaRuta3.detalles.push(new detalle_1.Detalle(3150, 3300, 10, 15, 20, 30));
        hojaRuta3.detalles.push(new detalle_1.Detalle(3300, 3500, 10, 15, 20, 30));
        vehiculo.hojasRutas.push(hojaRuta1, hojaRuta2, hojaRuta3);
        output += `Total kms hoja de ruta n° 1: ${hojaRuta1.calcularTotalKilometros()}\n`;
        output += `Total kms hoja de ruta n° 2: ${hojaRuta2.calcularTotalKilometros()}\n`;
        output += `Total kms hoja de ruta n° 3: ${hojaRuta3.calcularTotalKilometros()}\n`;
        const totalEnero = vehiculo.calcularTotalKilometrosRecorridos(new Date(2025, 1, 1), new Date(2025, 1, 31));
        output += `Total kms recorridos en enero 2025: ${totalEnero}\n`;
        const totalTodo = vehiculo.calcularTotalKilometrosRecorridos(new Date(2025, 1, 1), new Date(2025, 12, 31));
        output += `Total kms recorridos en todo 2025: ${totalTodo}\n`;
        return output;
    }
}
exports.TestA = TestA;
