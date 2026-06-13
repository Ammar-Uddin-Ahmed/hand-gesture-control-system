let noHandFrames = 0;

function onResults(results) {
     ctx.clearRect(0, 0, canvas.width, canvas.height);
     if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
        noHandFrames++;
        if (noHandFrames > 10) {
          console.log("Resetting detection state...");
        }
        return;
     }
      noHandFrames = 0;
     const landmarks = results.multiHandLandmarks[0];

     const thumb = landmarks[4];
     const index = landmarks[8];
     const middle = landmarks[12];
     const ring = landmarks[16];
     const pinky = landmarks[20];

     const isHandOpen = index.y < landmarks[6].y && middle.y < landmarks[10].y && 
                        ring.y < landmarks[14].y && pinky.y < landmarks[18].y;

     // distance between thumb and index finger
     const dx = thumb.x - index.x;
     const dy = thumb.y - index.y;
     
     const pinchDistance = Math.sqrt(dx * dx + dy * dy);

     const isPinching = pinchDistance < 0.05;

    updateMovement(index, isPinching, isHandOpen);
    updateSlider();
    checkHover(state.smoothX, state.smoothY);
    drawDot(state.smoothX, state.smoothY);

    handlePinch(isPinching);

    if (state.draggingSlider && isPinching) {
      updateSliderPosition(state.draggingSlider);
    }
  }