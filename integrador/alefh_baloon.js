let y = 300;

function setup() {
  createCanvas(400,400);
}

function draw() {
  background(135, 206, 235);

  fill(255, 0, 0);
  circle(200, y, 60);
  line(200, y + 30, 200, y + 80);

  y = y - 1;

  if (y < -30) {
    y = 330;
  }
  // nuvens 
  stroke(255);
  fill(255);

  circle(80, 70, 40);
  circle(100, 60, 40);
  circle(120, 70, 40);

  circle(300, 90, 40);
  circle(320, 80, 40);
  circle(340, 90, 40);
}