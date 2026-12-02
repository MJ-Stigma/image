const progressBar = document.getElementById("progress");
const percentText = document.getElementById("percent");
const countText = document.getElementById("count");
const timerText = document.getElementById("timer");
const stateText = document.getElementById("state");
const log = document.getElementById("log");
const running = document.getElementById("running");
const prank = document.getElementById("prank");
const again = document.getElementById("again");

const messages = [
 "Indexando directorios temporales...",
  "Analizando estructura de carpetas...",
  "Comprimiendo datos ...",
  "Validando contraseñas...",
  "Extraendo contraseñas...",
  "Organizando archivos ...",
  "Guardado exitoso..."
  
];

let intervalId;

function addLog(message) {
  const line = document.createElement("p");
  line.textContent = "> " + message;
  log.appendChild(line);
  while (log.children.length > 5) log.removeChild(log.firstChild);
}

function startPrank() {
  clearInterval(intervalId);
  let value = 1;
  log.innerHTML = "<p>&gt; Inicializando entorno seguro...</p><p>&gt; Preparando archivos de prueba...</p>";
  running.classList.remove("hidden");
  prank.classList.add("hidden");
  progressBar.style.width = "1%";
  percentText.textContent = "1%";
  countText.textContent = "0 / 1,284";
  timerText.textContent = "00:30";
  stateText.textContent = "EJECUTANDO";

  intervalId = setInterval(() => {
    value = Math.min(100, value + 1);
    progressBar.style.width = value + "%";
    percentText.textContent = value + "%";
    countText.textContent = `${Math.round(1284 * value / 100).toLocaleString("es-ES")} / 1,284`;
    timerText.textContent = `00:${String(Math.ceil((100 - value) * 0.3)).padStart(2, "0")}`;

    if (value % 13 === 0 && value < 100) {
      addLog(messages[Math.floor(Math.random() * messages.length)]);
    }
    if (value === 100) {
      clearInterval(intervalId);
      stateText.textContent = "COMPLETADO";
      addLog("Simulación finalizada correctamente.");
      setTimeout(() => {
        running.classList.add("hidden");
        prank.classList.remove("hidden");
      }, 900);
    }
  }, 70);
}

again.addEventListener("click", startPrank);
startPrank();

again.addEventListener("click", startPrank);
startPrank();
