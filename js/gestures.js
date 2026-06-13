function handlePinch(isPinching) {
    if (isPinching && !state.lastPinch && !state.clickCooldown) {
        const frozenX = state.smoothX;
        const frozenY = state.smoothY;
        const el = document.elementFromPoint(frozenX, frozenY);

        if (el && el.type === "range") {
            state.draggingSlider = el;
        }

        triggerClick(frozenX, frozenY);

        state.clickCooldown = true;
        setTimeout(() => { state.clickCooldown = false; }, 500);
    }
    state.lastPinch = isPinching;
    if (!isPinching && state.draggingSlider) {
        state.draggingSlider = null;
    }
}

function triggerClick(x, y) {
    const el = document.elementFromPoint(x, y);
    if (!el) return;
    if (el && el.type === "range") {
      state.draggingSlider = el;
    }
    if (el.tagName === "CANVAS") return;
    if (el.tagName === "INPUT") {
      el.focus();
    }
    // visual feedback
    flashCursor(x, y);
    el.click();
    // cooldown to prevent spam clicks
    state.clickCooldown = true;
    setTimeout(() => state.clickCooldown = false, 500);
  }
  
  function flashCursor(x, y) {
     const cursor = document.createElement("div");
     
     cursor.style.position = "fixed";
     cursor.style.left = x + "px";
     cursor.style.top = y + "px";
     cursor.style.width = "25px";
     cursor.style.height = "25px";
     cursor.style.borderRadius = "50%";
     cursor.style.background = "white";
     cursor.style.transform = "translate(-50%, -50%)";
     cursor.style.zIndex = "9999";
     cursor.style.opacity = "0.8";
     cursor.style.transition = "0.3s";
     document.body.appendChild(cursor);
     setTimeout(() => {
       cursor.style.opacity = "0";
       cursor.style.transform = "translate(-50%, -50%) scale(2)";
     }, 50);
     setTimeout(() => {
       cursor.remove();
     }, 300);
  }

  function updateSliderPosition(slider) {
    const rect = slider.getBoundingClientRect();

    let percent = (state.smoothX - rect.left) / rect.width;

    percent = Math.max(0, Math.min(1, percent));

    slider.value =
        Number(slider.min) +
        percent * (slider.max - slider.min);
        slider.addEventListener("input", function () {
    console.log("Visible value:", this.value);
});
    slider.style.display = "none";
    slider.offsetHeight; // force reflow
    slider.style.display = "";
    console.log(slider.value);

    slider.dispatchEvent(new Event("input"));
}

