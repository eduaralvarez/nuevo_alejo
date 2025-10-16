type AlertaCorreo = {
  tipo: "correo";
  destino: string;
  titulo: string;
  mensaje: string;
};

type AlertaTexto = {
  tipo: "texto";
  telefono: string;
  contenido: string;
};

type AlertaPush = {
  tipo: "push";
  encabezado: string;
  detalle: string;
  idDispositivo: string;
};

type Alerta = AlertaCorreo | AlertaTexto | AlertaPush;

function enviarAlerta(alerta: Alerta): void {
  switch (alerta.tipo) {
    case "correo":
      console.log(`📧 Enviando CORREO a ${alerta.destino}`);
      console.log(`Título: ${alerta.titulo}`);
      console.log(`Mensaje: ${alerta.mensaje}`);
      break;

    case "texto":
      console.log(`📱 Enviando MENSAJE DE TEXTO a ${alerta.telefono}`);
      console.log(`Contenido: ${alerta.contenido}`);
      break;

    case "push":
      console.log(`🔔 Enviando PUSH al dispositivo ${alerta.idDispositivo}`);
      console.log(`Encabezado: ${alerta.encabezado}`);
      console.log(`Detalle: ${alerta.detalle}`);
      break;

    default:
      console.log("⚠️ Tipo de alerta desconocido");
  }
}

const alertaCorreo: AlertaCorreo = {
  tipo: "correo",
  destino: "cliente@ejemplo.com",
  titulo: "Registro exitoso",
  mensaje: "Gracias por unirte a nuestro servicio."
};

const alertaTexto: AlertaTexto = {
  tipo: "texto",
  telefono: "+573214567890",
  contenido: "Tu reserva ha sido confirmada."
};

const alertaPush: AlertaPush = {
  tipo: "push",
  encabezado: "Actualización disponible",
  detalle: "Instala la nueva versión para obtener mejoras.",
  idDispositivo: "XYZ789ABC"
};

enviarAlerta(alertaCorreo);
enviarAlerta(alertaTexto);
enviarAlerta(alertaPush);

export {};
