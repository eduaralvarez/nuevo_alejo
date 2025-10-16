interface Persona {
  nombre: string;
  edad: number;
  activa: boolean;
  rol: "administrador" | "editor" | "invitado";
}

function obtenerPersonasValidas(personas: Persona[]): Persona[] {
  return personas.filter(
    (p) => p.edad >= 18 && p.activa && p.rol !== "invitado"
  );
}

const listaPersonas: Persona[] = [
  { nombre: "Camila", edad: 25, activa: true, rol: "administrador" },
  { nombre: "Julián", edad: 17, activa: true, rol: "editor" },
  { nombre: "Laura", edad: 30, activa: false, rol: "editor" },
  { nombre: "Pedro", edad: 22, activa: true, rol: "invitado" },
  { nombre: "Valeria", edad: 28, activa: true, rol: "editor" },
];

const personasValidas = obtenerPersonasValidas(listaPersonas);

console.log("Personas válidas:");
console.log(personasValidas);

export {};
