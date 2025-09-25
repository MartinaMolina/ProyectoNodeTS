"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Factura = void 0;
class Factura {
    constructor(letra, numero, cliente, tipoPago, fecha) {
        this.recargo = 0;
        this.detalles = [];
        this.letra = letra;
        this.cliente = cliente;
        this.numero = numero;
        this.tipoPago = tipoPago;
        this.fecha = fecha;
        // Recargo según tipo de pago
        switch (tipoPago) {
            case "E": // Efectivo
            case "TD": // Débito
            case "TR": // Transferencia
                this.recargo = 0.05;
                break;
            case "TC": // Crédito
                this.recargo = 0.15;
                break;
            case "CC": // Cuenta Corriente
                this.recargo = 0.20;
                break;
            default:
                throw new Error("Tipo de pago inválido");
        }
    }
    set Cliente(cliente) {
        this.cliente = cliente;
    }
    pushDetalleFactura(detalleFactura) {
        this.detalles.push(detalleFactura);
        detalleFactura.Factura = this;
    }
    calcularTotalItems() {
        let total = 0;
        for (const d of this.detalles) {
            total += d.calcularSubTotal();
        }
        this.totalItems = total;
        return this.totalItems;
    }
    calcularTotalFinal() {
        const totalItems = this.calcularTotalItems();
        this.totalFinal = totalItems + (totalItems * this.recargo);
        return this.totalFinal;
    }
}
exports.Factura = Factura;
