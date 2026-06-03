function setup() {
  createCanvas(400,400);
}

function draw() {
  background(0);

  fill(150);
  ellipse(mouseX, mouseY, 120, 40);

  fill(0, 255, 0);
  ellipse(mouseX, mouseY - 15, 60, 30);

  fill(255, 255, 0);
  circle(mouseX - 30, mouseY, 10);
  circle(mouseX, mouseY, 10);
  circle(mouseX + 30, mouseY, 10);
}