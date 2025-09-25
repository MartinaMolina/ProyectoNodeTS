"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const testA_1 = require("./MODELO A/testA");
const testB_1 = require("./MODELO B/testB");
const app = (0, express_1.default)();
const PORT = 3000;
app.use(express_1.default.static("public"));
// Endpoint API para obtener resultados de TestA
app.get("/api/testA", (req, res) => {
    res.json({ resultado: testA_1.TestA.ejecutarTestA() });
});
// Endpoint API para obtener resultados de TestB
app.get("/api/testB", (req, res) => {
    res.json({ resultado: testB_1.TestB.ejecutarTestB() });
});
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:3000`); //${PORT}
});
