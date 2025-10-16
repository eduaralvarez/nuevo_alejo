type Transaccion = {
  monto: number;
  tipo: "ingreso" | "egreso";
  categoria: string;
};

function agruparsePorTipo(transacciones: Transaccion[]): { ingreso: number; egreso: number } {
  return transacciones.reduce(
    (acumulado, transaccion) => {
      if (transaccion.tipo === "ingreso") {
        acumulado.ingreso += transaccion.monto;
      } else {
        acumulado.egreso += transaccion.monto;
      }
      return acumulado;
    },
    { ingreso: 0, egreso: 0 }
  );
}

const listaTransacciones: Transaccion[] = [
  { monto: 150000, tipo: "ingreso", categoria: "salario" },
  { monto: 200000, tipo: "ingreso", categoria: "venta" },
  { monto: 50000, tipo: "egreso", categoria: "alimentación" },
  { monto: 130000, tipo: "egreso", categoria: "transporte" },
];

const resultado = agruparsePorTipo(listaTransacciones);

console.log("Suma total agrupada por tipo:");
console.log(resultado);
