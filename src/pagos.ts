type MetodoPago =
  | { tipo: "credito"; numero: string; codigo: string }
  | { tipo: "banco"; entidad: string; cuenta: string }
  | { tipo: "contado" };

function verificarPago(pago: MetodoPago): boolean {
  switch (pago.tipo) {
    case "credito":
      return !!pago.numero && !!pago.codigo;

    case "banco":
      return !!pago.entidad && !!pago.cuenta;

    case "contado":
      return true;

    default:
      return false;
  }
}

const pagoA: MetodoPago = { tipo: "credito", numero: "5555444433332222", codigo: "789" };
const pagoB: MetodoPago = { tipo: "banco", entidad: "Davivienda", cuenta: "987654321" };
const pagoC: MetodoPago = { tipo: "contado" };
const pagoD: MetodoPago = { tipo: "credito", numero: "", codigo: "" };

console.log("Pago A válido:", verificarPago(pagoA));
console.log("Pago B válido:", verificarPago(pagoB));
console.log("Pago C válido:", verificarPago(pagoC));
console.log("Pago D válido:", verificarPago(pagoD));

export {};
