function handlePinch(isPinching) {
    if (isPinching && !state.lastPinch && !state.clickCooldown) {
        const frozenX = state.smoothX;
        const frozenY = state.smoothY;

        triggerClick(frozenX, frozenY);

        state.clickCooldown = true;
        setTimeout(() => { state.clickCooldown = false; }, 500);
    }
    state.lastPinch = isPinching;
}

function triggerClick(x, y) {
    const el = document.elementFromPoint(x, y);
    if (!el) return;
    if (el.tagName === "CANVAS") return;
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

