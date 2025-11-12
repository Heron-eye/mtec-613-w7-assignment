function setup() {
  createCanvas(600, 400);
  background(18);
  noFill();

  // Circle amounts
  let numShapes = 20; 

  // Color array: RGB
  let colors = [];

  // From light blue to dark blue
  for (let i = 0; i < numShapes; i++) {
    let r = map(i, 0, numShapes - 1, 180, 20);
    let g = map(i, 0, numShapes - 1, 220, 30);
    let b = map(i, 0, numShapes - 1, 255, 80);
    colors.push([r, g, b]); 
  }

  const cx = width / 2;
  const cy = height / 2;

  const baseD = 50;
  const dStep = 15;
  const offX = 6;
  const offY = 3;

  for (let i = 0; i < numShapes; i++) {
    let d = baseD + i * dStep;
    let x = cx + i * offX;
    let y = cy + i * offY;

    // take color from array
    let c = colors[i];
    stroke(c[0], c[1], c[2]);
    strokeWeight(2);

    circle(x, y, d);
  }
}


