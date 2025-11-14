const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let radius = canvas.height / 2;
ctx.translate(radius, radius);
radius = radius * 0.90;

let manualMode = false;
let manualDate = null;

function drawClock() {
  ctx.clearRect(-canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);
  drawFace(ctx, radius);
  drawNumbers(ctx, radius);
  drawTime(ctx, radius);
}

//time face part2
function drawFace(ctx, radius) {
  const grad = ctx.createRadialGradient(0, 0, radius * 0.95, 0, 0, radius * 1.05);
  grad.addColorStop(0, '#333');
  grad.addColorStop(0.5, 'white');
  grad.addColorStop(1, '#333');

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, 2 * Math.PI);
  ctx.fillStyle = 'white';
  ctx.fill();

  ctx.strokeStyle = grad;
  ctx.lineWidth = radius * 0.1;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.05, 0, 2 * Math.PI);
  ctx.fillStyle = '#333';
  ctx.fill();
}
//numbers part3
function drawNumbers(ctx, radius) {
  ctx.font = radius * 0.15 + "px Arial";
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  for (let num = 1; num <= 12; num++) {
    const ang = num * Math.PI / 6;
    ctx.save();
    ctx.rotate(ang);
    ctx.translate(0, -radius * 0.78);
    ctx.rotate(-ang);
    ctx.fillStyle = '#000';
    ctx.fillText(num.toString(), 0, 0);
    ctx.restore();
  }
}

function drawTime(ctx, radius) {
  let now;
  if (!manualMode) {
    now = new Date();
  } else {
    now = new Date(manualDate.getTime());
  }

  let hour = now.getHours();
  let minute = now.getMinutes();
  let second = now.getSeconds();

  //hour
  hour = hour % 12;
  const hourPos = (hour * Math.PI / 6) +
                  (minute * Math.PI / (6 * 60)) +
                  (second * Math.PI / (360 * 60));
  drawHand(ctx, hourPos, radius * 0.5, radius * 0.07);

  //minute
  const minutePos = (minute * Math.PI / 30) +
                    (second * Math.PI / (30 * 60));
  drawHand(ctx, minutePos, radius * 0.8, radius * 0.07);

  //second
  const secondPos = (second * Math.PI / 30);
  drawHand(ctx, secondPos, radius * 0.9, radius * 0.02);

  if (manualMode) {
    manualDate = new Date(manualDate.getTime() + 1000);
  }
}
//part4
function drawHand(ctx, pos, length, width) {
  ctx.save();
  ctx.beginPath();
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.rotate(pos);
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -length);
  ctx.strokeStyle = '#333';
  ctx.stroke();
  ctx.restore();
}
document.getElementById('setBtn').addEventListener('click', () => {
  const h = parseInt(document.getElementById('inHour').value) || 0;
  const m = parseInt(document.getElementById('inMinute').value) || 0;
  const s = parseInt(document.getElementById('inSecond').value) || 0;

  manualDate = new Date();
  manualDate.setHours(h, m, s, 0);
  manualMode = true;
});

document.getElementById('systemBtn').addEventListener('click', () => {
  manualMode = false;
  manualDate = null;
});
drawClock();
setInterval(drawClock, 1000);
