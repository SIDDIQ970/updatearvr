let capture;
let model1, model2, model3;
let activeModel = null;
let objects = [];

let soundTopi, soundKacamata, soundKalung;

function preload() {
  model1 = loadModel('model1.obj', true); // TOPI
  model2 = loadModel('model2.obj', true); // KACAMATA
  model3 = loadModel('model3.obj', true); // KALUNG

  soundTopi = loadSound('topi.mp3');
  soundKacamata = loadSound('kacamata.mp3');
  soundKalung = loadSound('kalung.mp3');
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);

  capture = createCapture(VIDEO);
  capture.size(640, 480);
  capture.hide();

  noStroke();
}

function draw() {
  // ===== BACKGROUND KAMERA =====
  push();
  translate(-width / 2, -height / 2);
  image(capture, 0, 0, width, height);
  pop();

  // ===== KAMERA FIX (ANTI KEPOTONG) =====
  camera(
    0, 0, 600,   // posisi kamera
    0, 0, 0,     // titik lihat
    0, 1, 0
  );

  // ===== LIGHTING =====
  ambientLight(60);
  directionalLight(255, 255, 255, 0.4, 0.8, -1);
  directionalLight(180, 180, 180, -0.5, 0.5, -0.2);
  pointLight(255, 255, 255, 0, -200, 300);

  // ===== DRAW OBJEK =====
  for (let obj of objects) {
    push();

    let floatY = sin(frameCount * 0.03 + obj.phase) * 6;
    translate(obj.x, obj.y + floatY, 150); // 🔥 Z POSITIF → TIDAK KEPOTONG
    rotateX(PI);
    rotateY(frameCount * 0.01);
    scale(obj.scale);

    if (obj.type === 'topi') {
      specularMaterial(255, 215, 0);
      shininess(120);
    }

    if (obj.type === 'kacamata') {
      specularMaterial(180, 220, 255);
      shininess(150);
    }

    if (obj.type === 'kalung') {
      specularMaterial(0, 255, 120);
      shininess(200);
    }

    model(obj.model);
    pop();
  }
}

function mousePressed() {
  if (!activeModel) return;

  let type =
    activeModel === model1 ? 'topi' :
    activeModel === model2 ? 'kacamata' :
    'kalung';

  objects.push({
    model: activeModel,
    type: type,
    x: mouseX - width / 2,
    y: mouseY - height / 2,
    phase: random(TWO_PI),
    scale: 0.8
  });

  playSound(type);
}

function playSound(type) {
  if (type === 'topi') soundTopi.play();
  if (type === 'kacamata') soundKacamata.play();
  if (type === 'kalung') soundKalung.play();
}

function selectAsset(name) {
  document.querySelectorAll('.ui-btn')
    .forEach(b => b.classList.remove('active'));

  event.target.closest('button').classList.add('active');

  if (name === 'model1') activeModel = model1;
  if (name === 'model2') activeModel = model2;
  if (name === 'model3') activeModel = model3;
}

function resetAR() {
  objects = [];
  activeModel = null;
}

function takeSnapshot() {
  saveCanvas('snapshot', 'png');
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
