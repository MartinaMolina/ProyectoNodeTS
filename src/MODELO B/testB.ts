import { Cliente } from "./cliente";
import { Articulo } from "./articulo";
import { Factura } from "./factura";
import { DetalleFactura } from "./detalleFactura";


export class TestB {
    public static ejecutarTestB(): void {

        console.log("===== TEST B =====");

        const cliente = new Cliente(1, "Verduleria Juan", 123456);

        const a1 = new Articulo(1, "Manzana", 100, "kg");
        const a2 = new Articulo(2, "Banana", 50, "kg");
        const a3 = new Articulo(3, "Uva", 150, "kg");
        const a4 = new Articulo(4, "Sandia", 200, "kg");
        const a5 = new Articulo(5, "Frutilla", 300, "kg");

        const f1 = new Factura("A", 1, cliente, "E", new Date(2025, 10, 15));
        f1.detalles.push(new DetalleFactura(a1, 1));
        f1.detalles.push(new DetalleFactura(a2, 2));

        const f2 = new Factura("B", 2, cliente, "TC", new Date(2025, 8, 20)); // tarjeta credito
        f2.detalles.push(new DetalleFactura(a3, 1));
        f2.detalles.push(new DetalleFactura(a4, 1));

        const f3 = new Factura("C", 3, cliente, "TR", new Date(2025, 7, 31)); // transferencia
        f3.detalles.push(new DetalleFactura(a5, 1));
        f3.detalles.push(new DetalleFactura(a2, 3));

        cliente.facturas.push(f1, f2, f3);

        console.log("Total Factura n° 1: $", f1.calcularTotalFinal());
        console.log("Total Factura n° 2: $", f2.calcularTotalFinal());
        console.log("Total Factura n° 3: $", f3.calcularTotalFinal());

        console.log("Total facturado en efectivo: $", cliente.totalFacturadoXTipoPago("E"));
        console.log("Total facturado con tarjeta de crédito: $", cliente.totalFacturadoXTipoPago("TC"));
        console.log("Total facturado (todos los medios): $", cliente.totalFacturadoXTipoPago());
    }
}