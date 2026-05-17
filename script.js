let nivelElegido = null;
let parqueoElegido = null;

function mostrarReserva(){
  document.getElementById("reserva").classList.remove("oculto");
  document.getElementById("reserva").scrollIntoView({ behavior: "smooth" });
}

function seleccionarNivel(nivel){
  nivelElegido = nivel;
  parqueoElegido = null;

  document.getElementById("nivelSeleccionado").innerText =
    `Nivel ${nivel} seleccionado. Elige un parqueo disponible.`;

  const contenedor = document.getElementById("parqueos");
  contenedor.innerHTML = "";

  const inicio = nivel * 100;

  for(let i = 1; i <= 20; i++){
    const numero = inicio + i;
    const ocupado = i === 4 || i === 8 || i === 13 || i === 17;

    const div = document.createElement("div");
    div.className = ocupado ? "parqueo ocupado" : "parqueo";
    div.innerText = numero;

    if(!ocupado){
      div.onclick = function(){
        seleccionarParqueo(numero, div);
      };
    }

    contenedor.appendChild(div);
  }
}

function seleccionarParqueo(numero, elemento){
  parqueoElegido = numero;

  document.querySelectorAll(".parqueo").forEach(p => {
    p.classList.remove("seleccionado");
  });

  elemento.classList.add("seleccionado");
}

function confirmarReserva(){
  const nombre = document.getElementById("nombre").value;
  const dpi = document.getElementById("dpi").value;
  const correo = document.getElementById("correo").value;
  const telefono = document.getElementById("telefono").value;
  const vehiculo = document.getElementById("vehiculo").value;
  const placa = document.getElementById("placa").value;
  const metodo = document.getElementById("metodoPago").value;

  if(!nivelElegido || !parqueoElegido){
    alert("Primero selecciona nivel y número de parqueo.");
    return;
  }

  if(!nombre || !dpi || !correo || !telefono || !vehiculo || !placa){
    alert("Completa todos tus datos antes de pagar.");
    return;
  }

  document.getElementById("resultado").innerHTML = `
    <h3>¡Reserva confirmada!</h3>
    <p>Tu pago de <strong>Q35.00</strong> fue procesado correctamente.</p>

    <div class="detalle">
      <p><strong>Nombre:</strong> ${nombre}</p>
      <p><strong>DPI:</strong> ${dpi}</p>
      <p><strong>Correo:</strong> ${correo}</p>
      <p><strong>Teléfono:</strong> ${telefono}</p>
      <p><strong>Vehículo:</strong> ${vehiculo}</p>
      <p><strong>Placa:</strong> ${placa}</p>
      <p><strong>Nivel:</strong> ${nivelElegido}</p>
      <p><strong>Número de parqueo:</strong> ${parqueoElegido}</p>
      <p><strong>Método de pago:</strong> ${metodo}</p>
      <p><strong>Total pagado:</strong> Q35.00</p>
    </div>

    <div class="qr">▦</div>
    <p>Presenta este código QR para ingresar al parqueo exclusivo.</p>
  `;

  document.getElementById("confirmacion").scrollIntoView({ behavior: "smooth" });
}