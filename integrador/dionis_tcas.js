let outroAviaoX = [];
let outroAviaoY = [];
let outroAviaoVelocidade = [];
let totalTrafego = 12;

let somAlarme;

function preload() {
  somAlarme = loadSound('tcas_sound.m4a');
}

function setup() {
  let canvas = createCanvas(800, 600);

  for (let i = 0; i < totalTrafego; i++) {
    outroAviaoX[i] = random(400, 1200); 
    outroAviaoY[i] = random(50, 450); 
    outroAviaoVelocidade[i] = random(1, 3);
  }
}

function draw() {
  background(15);

  let meuAviaoX = width / 2;
  let meuAviaoY = height / 2;

  noFill();
  stroke(50);
  strokeWeight(1);
  ellipse(meuAviaoX, meuAviaoY, 400, 400); 
  ellipse(meuAviaoX, meuAviaoY, 200, 200); 

  let perigo = false;

  for (let i = 0; i < totalTrafego; i++) {
    let distancia = dist(outroAviaoX[i], outroAviaoY[i], meuAviaoX, meuAviaoY);

    if (distancia < 100) {
      fill(255, 50, 50);
      perigo = true;
    } 
    else if (distancia < 200) {
      fill(255, 200, 0); // Amarelo
    } 
    else {
      fill(0, 200, 255); // Azul
    }

    noStroke();
    ellipse(outroAviaoX[i], outroAviaoY[i], 12, 12);

    outroAviaoX[i] -= outroAviaoVelocidade[i];

    if (outroAviaoX[i] < -50) {
      outroAviaoX[i] = width + 50;
      outroAviaoY[i] = random(50, 550);
    }
  }

  if (perigo === true) {
    if (!somAlarme.isPlaying()) {
      somAlarme.play();
    }
  } else {
    somAlarme.stop();
  }

  fill(255);
  ellipse(meuAviaoX, meuAviaoY, 15, 15);
}

function mouseClicked() {
  if (mouseX >= 390 && mouseX <= 410 && mouseY >= 290 && mouseY <= 310) { 
      window.location.href = "dionis_horizonte.html"; 
  } 
}