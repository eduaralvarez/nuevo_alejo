{
  type RegistroCambio = {
    tipo: "nombre" | "correo" | "contraseña";
    fecha: string;
  };

  function contarCambios(cambios: RegistroCambio[]) {
    const resumen = { nombre: 0, correo: 0, contraseña: 0 };
    for (const cambio of cambios) {
      if (cambio.tipo === "nombre") resumen.nombre++;
      else if (cambio.tipo === "correo") resumen.correo++;
      else if (cambio.tipo === "contraseña") resumen.contraseña++;
    }
    return resumen;
  }

  const historial: RegistroCambio[] = [
    { tipo: "nombre", fecha: "2025-01-10" },
    { tipo: "correo", fecha: "2025-02-12" },
    { tipo: "contraseña", fecha: "2025-03-05" },
    { tipo: "correo", fecha: "2025-04-20" },
    { tipo: "contraseña", fecha: "2025-05-15" },
    { tipo: "contraseña", fecha: "2025-06-10" },
  ];

  const resultado = contarCambios(historial);
  console.log("Resumen de cambios del usuario:");
  console.log(resultado);
}

