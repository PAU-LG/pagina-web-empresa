function enviar() {

  let nombre = document.getElementById("nombre").value;
  let correo = document.getElementById("correo").value;

  if (nombre === "" || correo === "") {
    alert("Complete todos los campos");
    return;
  }

  db.collection("contactos").add({
    nombre: nombre,
    correo: correo,
    fecha: new Date()
  })
  .then(() => {

    let mensaje = document.getElementById("mensaje");
    mensaje.innerText = "Mensaje enviado correctamente";
    mensaje.style.color = "lightgreen";

    // limpiar campos
    document.getElementById("nombre").value = "";
    document.getElementById("correo").value = "";

  })
  .catch(error => {
    console.error("Error:", error);
  });
}