let mesasDisponibles = 5;

function verificarDisponibilidad(mesasSolicitadas) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (mesasSolicitadas <= mesasDisponibles) {
        resolve("Mesas disponibles");
      } else {
        reject("No hay suficientes mesas disponibles");
      }
    }, 1000);
  });
}


function enviarConfirmacionReserva(nombreCliente) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const exito = Math.random() > 0.3; 

      if (exito) {
        resolve(`Correo enviado a ${nombreCliente}`);
      } else {
        reject("Error al enviar el correo de confirmación");
      }
    }, 1000);
  });
}


async function hacerReserva(nombreCliente, mesasSolicitadas) {
  try {
    console.log("Verificando disponibilidad...");
    await verificarDisponibilidad(mesasSolicitadas);

    console.log("Confirmando reserva...");
    const mensajeCorreo = await enviarConfirmacionReserva(nombreCliente);

    console.log("Reserva completada con éxito");
    console.log(mensajeCorreo);
  } catch (error) {
    console.log("Ocurrió un problema:");
    console.log(error);
  }
}


hacerReserva("Jose", 2); 
hacerReserva("Maria", 10); 
hacerReserva("Luis", 3);  