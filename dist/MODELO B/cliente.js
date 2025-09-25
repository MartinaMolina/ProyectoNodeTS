"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cliente = void 0;
class Cliente {
    constructor(numero, razonSocial, cuit) {
        this.facturas = [];
        this.numero = numero;
        this.razonSocial = razonSocial;
        this.cuit = cuit;
    }
    pushFactura(factura) {
        this.facturas.push(factura);
        factura.Cliente = this;
    }
    totalFacturadoXTipoPago(tipoPago) {
        const tiposValidos = ["E", "TD", "TC", "CC", "TR"];
        let total = 0;
        if (tipoPago && !tiposValidos.includes(tipoPago)) {
            throw new Error("Tipo de pago inválido");
        }
        this.facturas.forEach(f => {
            if (!tipoPago || f.tipoPago === tipoPago) {
                total += f.calcularTotalFinal();
            }
        });
        return total;
    }
}
exports.Cliente = Cliente;
