const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game',
  scene: { preload, create }
};

const game = new Phaser.Game(config);

let resultText, scoreText, playerScore = 0, pcScore = 0;

function preload() {}

function create() {
  // Fondo degradado
  this.add.rectangle(400, 300, 800, 600, 0x87ceeb); // cielo azul
  this.add.rectangle(400, 550, 800, 100, 0x228b22); // césped verde

  const opciones = ["✊", "✋", "✌"]; // piedra, papel, tijeras
  const nombres = ["piedra", "papel", "tijeras"];

  // Botones de opciones
  for (let i = 0; i < opciones.length; i++) {
    const opcion = this.add.text(200 + i * 200, 400, opciones[i], {
      fontSize: "80px",
      color: "#fff"
    }).setOrigin(0.5).setInteractive();

    opcion.on("pointerdown", () => {
      jugar(nombres[i], this);
    });
  }

  // Texto de resultado
  resultText = this.add.text(400, 150, "Elige una opción", {
    fontSize: "28px",
    color: "#000",
    backgroundColor: "#fff",
    padding: { x: 10, y: 5 }
  }).setOrigin(0.5);

  // Texto de puntaje
  scoreText = this.add.text(400, 250, "Jugador: 0 | PC: 0", {
    fontSize: "26px",
    color: "#fff"
  }).setOrigin(0.5);

  // Botón de reinicio
  const restartBtn = this.add.text(400, 500, "🔄 Reiniciar", {
    fontSize: "28px",
    backgroundColor: "#000",
    color: "#fff",
    padding: { x: 15, y: 10 }
  }).setOrigin(0.5).setInteractive();

  restartBtn.on("pointerdown", () => {
    playerScore = 0;
    pcScore = 0;
    scoreText.setText("Jugador: 0 | PC: 0");
    resultText.setText("Elige una opción");
  });
}

function jugar(eleccionJugador, scene) {
  const opciones = ["piedra", "papel", "tijeras"];
  const eleccionPC = Phaser.Utils.Array.GetRandom(opciones);

  let resultado = "";

  if (eleccionJugador === eleccionPC) {
    resultado = "Empate 🤝";
  } else if (
    (eleccionJugador === "piedra" && eleccionPC === "tijeras") ||
    (eleccionJugador === "papel" && eleccionPC === "piedra") ||
    (eleccionJugador === "tijeras" && eleccionPC === "papel")
  ) {
    resultado = "¡Ganaste! 🎉";
    playerScore++;
  } else {
    resultado = "Perdiste 😢";
    pcScore++;
  }

  resultText.setText(`Tú: ${eleccionJugador} | PC: ${eleccionPC}\n${resultado}`);
  scoreText.setText(`Jugador: ${playerScore} | PC: ${pcScore}`);
}
