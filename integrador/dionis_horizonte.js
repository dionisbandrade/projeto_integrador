function setup() {
  let canvas = createCanvas(800, 600);
  
  canvas.parent('canvas-container');
  
  angleMode(DEGREES); // Usar graus de 0 a 360 facilita a matemática
}

function draw() {
  background(30);


  let inclinacao = map(mouseX, 0, width, -45, 45); 
  
  let alturaNariz = map(mouseY, 0, height, -150, 150); 

  translate(width/2, height/2);
  
  rotate(inclinacao);

  fill(40, 100, 200);
  rect(-800, -800 + alturaNariz, 1600, 800);

  fill(120, 70, 30);
  rect(-800, 0 + alturaNariz, 1600, 800);

  stroke(255);
  strokeWeight(3);
  line(-800, alturaNariz, 800, alturaNariz);

  rotate(-inclinacao);

  stroke(255, 200, 0);
  strokeWeight(6);
  line(-100, 0, -40, 0); 
  line(100, 0, 40, 0);  
  point(0, 0);           
}

function mouseClicked() {
  if (mouseX > 400 && mouseY > 300 && mouseY < 600) {
    window.location.href = "alefh_paisagem.html";
  }
}