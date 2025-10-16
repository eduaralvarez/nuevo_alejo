interface InputFormulario {
  etiqueta: string;
  tipo: "texto" | "numero" | "email";
  valor: string | number;
}

function verificarInputs(inputs: InputFormulario[]): string[] {
  const inputsErroneos: string[] = [];

  for (const input of inputs) {
    switch (input.tipo) {
      case "texto":
        if (typeof input.valor !== "string" || input.valor.trim() === "") {
          inputsErroneos.push(input.etiqueta);
        }
        break;

      case "numero":
        if (typeof input.valor !== "number" || isNaN(input.valor)) {
          inputsErroneos.push(input.etiqueta);
        }
        break;

      case "email":
        const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (typeof input.valor !== "string" || !patronEmail.test(input.valor)) {
          inputsErroneos.push(input.etiqueta);
        }
        break;
    }
  }

  return inputsErroneos;
}

const listaInputs: InputFormulario[] = [
  { etiqueta: "usuario", tipo: "texto", valor: "Carlos" },
  { etiqueta: "edad", tipo: "numero", valor: "treinta" },
  { etiqueta: "correo", tipo: "email", valor: "carlosmail.com" },
  { etiqueta: "telefono", tipo: "numero", valor: 3216549870 },
];

const erroneos = verificarInputs(listaInputs);

if (erroneos.length > 0) {
  console.log("Campos con error:", erroneos);
} else {
  console.log("Todos los campos son válidos");
}

export {};
