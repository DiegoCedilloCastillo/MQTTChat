// Configuración del Broker MQTT
const broker = "broker.hivemq.com";
const port = 8000;
const topic = "chat/global";

// Elementos del DOM
const output = document.getElementById("output");
const usuarioInput = document.getElementById("usuario");
const mensajeInput = document.getElementById("mensaje");
const enviarBtn = document.getElementById("enviar");

// Crear un cliente MQTT
const client = new Paho.MQTT.Client(broker, port, "cliente_" + parseInt(Math.random() * 100));

// Establecer callbacks
client.onConnectionLost = onConnectionLost;
client.onMessageArrived = onMessageArrived;

// Conectarse al broker
client.connect({ onSuccess: onConnect });

// Callback de conexión exitosa
function onConnect() {
    console.log("Conectado al broker MQTT");
    // Suscribirse al tópico del chat
    client.subscribe(topic);
}

// Callback de conexión perdida
function onConnectionLost(responseObject) {
    if (responseObject.errorCode !== 0) {
        console.log("Conexión perdida: " + responseObject.errorMessage);
    }
}

// Callback de llegada de mensaje
function onMessageArrived(message) {
    console.log("Mensaje recibido: " + message.payloadString);
    const data = JSON.parse(message.payloadString);
    output.innerHTML += `<p><strong>${data.usuario}:</strong> ${data.mensaje}</p>`;
    // Hacer scroll hacia abajo
    const chatWindow = document.getElementById("chat-window");
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Función para enviar un mensaje
function enviarMensaje() {
    const usuario = usuarioInput.value;
    const mensaje = mensajeInput.value;

    if (usuario && mensaje) {
        const messageObj = {
            usuario: usuario,
            mensaje: mensaje
        };
        const message = new Paho.MQTT.Message(JSON.stringify(messageObj));
        message.destinationName = topic;
        client.send(message);
        mensajeInput.value = "";
    } else {
        alert("Por favor, ingresa tu nombre de usuario y un mensaje.");
    }
}

// Event listener para el botón de enviar
enviarBtn.addEventListener("click", enviarMensaje);

// Event listener para la tecla Enter en el campo de mensaje
mensajeInput.addEventListener("keypress", function (e) {
    if (e.key === 'Enter') {
        enviarMensaje();
    }
});