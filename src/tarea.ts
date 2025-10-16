interface Tareas {
  id: number;
  descripcion: string;
  completada: boolean;
  estado: "pendiente" | "en_progreso" | "finalizada";
}

function filtrarTareas(tareas: Tareas[]): Tareas[] {
  return tareas.filter(
    (tarea) => tarea.estado === "pendiente" || tarea.estado === "en_progreso"
  );
}

const listaTareas: Tareas[] = [
  { id: 1, descripcion: "Estudiar express", completada: false, estado: "en_progreso" },
  { id: 2, descripcion: "Hacer tareas", completada: false, estado: "pendiente" },
  { id: 3, descripcion: "Leer periodico", completada: true, estado: "finalizada" },
];

const tareasFiltradas = filtrarTareas(listaTareas);

console.log("Tareas pendientes o en progreso:");
console.log(tareasFiltradas);
