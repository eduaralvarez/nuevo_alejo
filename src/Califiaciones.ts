interface Nota {
  alumnoId: number;
  asignatura: string;
  tipo: "tareas" | "quiz" | "examen";
  valor: number;
}

function calcularPromedioPorTipo(
  notas: Nota[],
  alumnoId: number
): { [tipo: string]: number } {
  const notasDelAlumno = notas.filter((n) => n.alumnoId === alumnoId);

  const sumaPorTipo: Record<string, { total: number; cantidad: number }> = {};

  for (const nota of notasDelAlumno) {
    const { tipo, valor } = nota;
    if (!sumaPorTipo[tipo]) {
      sumaPorTipo[tipo] = { total: 0, cantidad: 0 };
    }
    sumaPorTipo[tipo].total += valor;
    sumaPorTipo[tipo].cantidad++;
  }

  const promedioPorTipo: Record<string, number> = {};
  for (const tipo in sumaPorTipo) {
    const { total, cantidad } = sumaPorTipo[tipo];
    promedioPorTipo[tipo] = parseFloat((total / cantidad).toFixed(2));
  }

  return promedioPorTipo;
}

const notas: Nota[] = [
  { alumnoId: 1, asignatura: "Matemáticas", tipo: "tareas", valor: 4.5 },
  { alumnoId: 1, asignatura: "Matemáticas", tipo: "quiz", valor: 3.8 },
  { alumnoId: 1, asignatura: "Matemáticas", tipo: "examen", valor: 4.2 },
  { alumnoId: 1, asignatura: "Matemáticas", tipo: "tareas", valor: 5.0 },
  { alumnoId: 2, asignatura: "Ciencias", tipo: "examen", valor: 3.5 },
  { alumnoId: 1, asignatura: "Matemáticas", tipo: "quiz", valor: 4.0 },
];

const resultado = calcularPromedioPorTipo(notas, 1);

console.log("Promedio por tipo del alumno 1:");
console.log(resultado);

export {};
