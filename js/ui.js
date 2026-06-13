function drawDot(x, y) {
    const cursor = document.getElementById("gestureCursor");
    cursor.style.left = x + "px";
    cursor.style.top = y + "px";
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

function updateSlider() {
  if (!state.draggingSlider) {
        return;
    }
  const slider = state.draggingSlider;
  const rect = slider.getBoundingClientRect();

  let percent = (state.smoothX - rect.left) / rect.width;

  percent = Math.max(0, Math.min(1, percent));

  slider.value = slider.min + percent * (slider.max - slider.min);

  slider.dispatchEvent(new Event("input"));
}

