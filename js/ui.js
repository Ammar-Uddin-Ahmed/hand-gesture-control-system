function drawDot(x, y) {
   ctx.beginPath();
   ctx.arc(x, y, 15, 0, 2 * Math.PI);
   ctx.fillStyle = "red";
   ctx.fill();
}

