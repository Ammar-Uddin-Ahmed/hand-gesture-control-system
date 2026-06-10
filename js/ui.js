function drawDot(x, y) {
   ctx.beginPath();
   ctx.arc(x, y, 15, 0, 2 * Math.PI);
   ctx.fillStyle = "red";
   ctx.fill();
}

function checkHover(x, y) {
    document.querySelectorAll(".hover-target").forEach(element => {
  
      const rect = element.getBoundingClientRect();
  
      const isInside =
        x >= rect.left &&
        x <= rect.right &&
        y >= rect.top &&
        y <= rect.bottom;
  
      element.classList.toggle("hovered", isInside);
    });
}

