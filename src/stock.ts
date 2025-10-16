interface Productos {
  id: number;
  nombre: string;
  cantidad: number;
  categoria: "alimentos" | "tecnología" | "papelería";
}

function Bajostock(producto: Productos): boolean {
  switch (producto.categoria) {
    case "alimentos":
      return producto.cantidad < 20;
    case "tecnología":
      return producto.cantidad < 5;
    case "papelería":
      return producto.cantidad < 50;
    default:
      return false;
  }
}

const productos: Productos[] = [
  { id: 1, nombre: "Manzanas", cantidad: 15, categoria: "alimentos" },
  { id: 2, nombre: "Laptop", cantidad: 3, categoria: "tecnología" },
  { id: 3, nombre: "Cuadernos", cantidad: 80, categoria: "papelería" },
  { id: 4, nombre: "Auriculares", cantidad: 6, categoria: "tecnología" },
  { id: 5, nombre: "Galletas", cantidad: 25, categoria: "alimentos" },
];

for (const producto of productos) {
  if (Bajostock(producto)) {
    console.log(` ${producto.nombre} tiene bajo stock (${producto.cantidad} unidades).`);
  } else {
    console.log(` ${producto.nombre} tiene stock suficiente.`);
  }
}

export {};
