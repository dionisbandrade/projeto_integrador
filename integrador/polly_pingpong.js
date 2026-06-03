let circuloX = 200, circuloY = 200, velocidadeX = 4, Xretangulo = 150, velocidadeY = 4;
corCirculo = "#97dffc";
function setup() {
  createCanvas(800, 400);
}

function draw() {
  background("#023e7d");

  fill(corCirculo);

  circle(circuloX, circuloY, 30);

  fill("#ffafcc")
  rect(Xretangulo, 360, 80, 15);


  circuloY += velocidadeY;

  // Rebater em cima e embaixo
  if (circuloY < 0) {
    velocidadeY = -velocidadeY;
  }
  circuloX += velocidadeX;
  // bater lateral
  if (circuloX > width || circuloX < 0) {
    velocidadeX = -velocidadeX;
  }

  // Rebater no retangulo
  if (
    circuloY >= 360 &&
    circuloX >= Xretangulo &&
    circuloX <= Xretangulo + 80
  ) {
    corCirculo = color(random(255), random(255), random(255));
    velocidadeY = -velocidadeY;
  }
  //move o retangulo 
  Xretangulo = constrain(mouseX, 0, width - 80);

  if (circuloY > height) {
    circuloX = width / 2;
    circuloY = height / 2;
  }
}

function mouseClicked() {
  if (mouseX > 400 && mouseX < 600 && mouseY > 150 && mouseY < 250) {
    window.location.href = "dionis_tcas.html";
  }
}