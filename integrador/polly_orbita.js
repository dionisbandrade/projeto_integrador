let angulo = 0; let anguloT = 0; let anguloMer = 0; let anguloVen = 0; let anguloMart = 0;
let = anguloJupi = 0; let anguloUra = 0; let anguloNet = 0;
let estrelas = [];

function setup() {
  createCanvas(windowWidth, 1200);

  for (let i = 0; i < 100; i++) {

    estrelas[i] = [];

    estrelas[i][0] = random(width);
    estrelas[i][1] = random(height);
    estrelas[i][2] = random(2, 8);
  }
}

function draw() {
  background(0);

  // estrelas
  noStroke();

  for (let i = 0; i < 100; i++) {

    fill(random(100, 255));

    circle(
      estrelas[i][0],
      estrelas[i][1],
      estrelas[i][2]
    );
  }
  // Sol
  textSize(80);
  textAlign(CENTER, CENTER);
  text("☀️", width / 2, height / 2);
  //mercurio
  let x3 = 100 * cos(-anguloMer) + width / 2;
  let y3 = 100 * sin(-anguloMer) + height / 2;
  textSize(20);
  text("🌑", x3, y3);

  //Venus
  let x4 = 150 * cos(-anguloVen) + width / 2;
  let y4 = 150 * sin(-anguloVen) + height / 2;
  textSize(40);
  text("🌕", x4, y4);

  //terra
  let x1 = 200 * cos(-anguloT) + width / 2;
  let y1 = 200 * sin(-anguloT) + height / 2;
  textSize(40);
  text("🌎", x1, y1);

  //marte 
  let x5 = 250 * cos(-anguloMart) + width / 2;
  let y5 = 250 * sin(-anguloMart) + height / 2;
  textSize(30);
  text("🔴", x5, y5);

  //jupiter 
  let x6 = 300 * cos(-anguloJupi) + width / 2;
  let y6 = 300 * sin(-anguloJupi) + height / 2;
  textSize(70);
  text("🟤", x6, y6);

  //saturno

  let x2 = 400 * cos(-angulo / 2) + width / 2;
  let y2 = 400 * sin(-angulo / 2) + height / 2;

  textSize(60);
  text("🪐", x2, y2);

  //urano
  let x7 = 470 * cos(-anguloUra) + width / 2;
  let y7 = 470 * sin(-anguloUra) + height / 2;
  textSize(50);
  text("🔵", x7, y7);

  //netuno 
  let x8 = 530 * cos(-anguloNet) + width / 2;
  let y8 = 530 * sin(-anguloNet) + height / 2;
  textSize(45);
  text("🔵", x8, y8);

  angulo += 0.02;

  anguloT += 1 / 60;

  anguloMer += 1 / 90;

  anguloVen += 1 / 120;

  anguloMart += 0.01;

  anguloJupi += 1 / 150;

  anguloUra += 1 / 180;

  anguloNet += 1 / 200;


}
function mouseClicked() {
  if (mouseX > width/2 - 40 && mouseX < width/2 + 40 && mouseY > height/2 - 40 && mouseY < height/2 + 40) {
    window.location.href = "polly_pingpong.html";
  }
}