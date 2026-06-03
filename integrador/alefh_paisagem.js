function setup() {
  createCanvas(800, 500);
}

function draw() {

  // Céu
  background(135, 206, 235);

  // Sol acompanha o mouse
  fill(255, 220, 0);
  noStroke();
  circle(mouseX, 100, 80);

  // Grama
  fill(50, 180, 75);
  rect(0, 350, width, 150);

  // Lago
  fill(0, 150, 255);
  ellipse(400, 400, 250, 80);

  // arvore tronco 
  fill(120, 70, 20);
  rect(650, 250, 30, 100);
  rect(60, 250, 30, 100);
  fill(30, 140, 50);
   // arvore planta
  circle(661, 200, 90);
  circle(665, 220, 90);
  circle(60, 220, 90);
  circle(80, 220, 90);
  
  
  
  // Nuvens
fill(255);

circle(140, 100, 50);
circle(180, 95, 60);
circle(220, 100, 50);

circle(540, 80, 50);
circle(580, 75, 60);
circle(620, 80, 50);
  
}

function mouseClicked() {
  if (mouseX >= 650 && mouseX <= 680 && mouseY >= 250 && mouseY <= 350) { 
      window.location.href = "alefh_baloon.html"; 
  } 
  
  else if (mouseX >= 60 && mouseX <= 90 && mouseY >= 250 && mouseY <= 350) {
      window.location.href = "alefh_ovni.html"; 
  }
}