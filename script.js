// Mensajes
const mensajes = [
  "Me encanta tu color canela, ese tono cálido que parece guardar la luz del atardecer en la piel. Me encanta tu sonrisa risueña, esa que ilumina todo a tu alrededor y convierte cualquier momento simple en algo especial.",
  "Eres pasión en cada palabra, en cada sueño, en cada mirada. Tienes el alma pintada de amarillo, como los girasoles que siempre buscan el sol, como esas flores amarillas que reflejan tu energía bonita y tu manera de brillar sin esfuerzo. Y aunque tu color favorito sea el púrpura, ese tono profundo y mágico que combina fuerza y dulzura, para mí tú eres la mezcla perfecta entre la intensidad y la ternura. No quiero ser solo un capítulo bonito en tu historia… quiero ser quien camine contigo en cada página. Quiero que seas la mujer a mi lado, no solo mi enamorada.",
  "¿Me permites ser tu loco para tu locura? 💜🌻"
];

const mensajeDiv = document.getElementById("mensaje");
let index = 0;

// Máquina de escribir
function escribirTexto(texto, callback) {
  let i = 0;
  mensajeDiv.innerHTML = "";
  const intervalo = setInterval(() => {
    mensajeDiv.innerHTML += texto.charAt(i);
    i++;
    if (i >= texto.length) {
      clearInterval(intervalo);
      if (callback) setTimeout(callback, 2000);
    }
  }, 50);
}

// Mostrar mensajes uno por uno
function mostrarMensajes() {
  if (index < mensajes.length) {
    escribirTexto(mensajes[index], () => {
      index++;
      mostrarMensajes();
    });
  }
}
mostrarMensajes();

// Flores cayendo (rosas rojas y púrpuras)
const flores = document.getElementById('flores');
function crearFlor() {
  const flor = document.createElement('div');
  flor.className = 'flor';
  const tipos = ["🌹", "🥀"]; 
  flor.textContent = tipos[Math.floor(Math.random() * tipos.length)];
  flor.style.left = Math.random() * 100 + '%';
  flor.style.animationDuration = (6 + Math.random() * 6) + 's';
  flores.appendChild(flor);
  setTimeout(() => flor.remove(), 12000);
}
setInterval(crearFlor, 700);

// Botones
const siBtn = document.getElementById('si');
const noBtn = document.getElementById('no');
const musica = document.getElementById('musica');

noBtn.addEventListener('click', () => {
  let size = parseFloat(window.getComputedStyle(siBtn).fontSize);
  siBtn.style.fontSize = (size + 5) + 'px';
  siBtn.style.padding = (15 + size/2) + 'px ' + (30 + size/2) + 'px';
});

siBtn.addEventListener('click', () => {
  document.querySelector('.botones').style.display = 'none';
  mensajeDiv.innerHTML = "💛 Gracias por decir que Sí 💛";

  // Iniciar música sincronizada
  musica.play();

  // Corazón gigante
  const corazon = document.createElement('div');
  corazon.textContent = "💜💛";
  corazon.style.position = "fixed";
  corazon.style.top = "50%";
  corazon.style.left = "50%";
  corazon.style.transform = "translate(-50%, -50%)";
  corazon.style.fontSize = "120px";
  corazon.style.animation = "latido 1s infinite";
  document.body.appendChild(corazon);

  // Estallido de flores
  for (let i = 0; i < 40; i++) {
    const flor = document.createElement('div');
    flor.className = 'flor';
    flor.textContent = ["🌹","🥀"][Math.floor(Math.random()*2)];
    flor.style.left = "50%";
    flor.style.top = "50%";
    flor.style.animation = `explosion 2s ease-out forwards`;
    flores.appendChild
        setTimeout(() => flor.remove(), 2500);
  }

  // Chispas doradas con destello
  const chispas = document.getElementById('chispas');
  for (let i = 0; i < 50; i++) {
    const chispa = document.createElement('div');
    chispa.className = 'chispa';
    chispa.style.left = (50 + Math.random()*40 - 20) + '%';
    chispa.style.top = "50%";
    chispas.appendChild(chispa);
    setTimeout(() => chispa.remove(), 2500);
  }

  // Anillo de rosas girando alrededor del corazón
  const anillo = document.getElementById('anillo');
  for (let i = 0; i < 8; i++) {
    const rosa = document.createElement('div');
    rosa.className = 'rosa';
    rosa.textContent = ["🌹","🥀"][Math.floor(Math.random()*2)];
    rosa.style.top = "50%";
    rosa.style.left = "50%";
    rosa.style.transformOrigin = "center";
    rosa.style.animationDelay = `${i*1.2}s`;
    anillo.appendChild(rosa);
  }
});
