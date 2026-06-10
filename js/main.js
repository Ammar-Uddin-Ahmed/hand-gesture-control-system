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

     const index = landmarks[8];

     const isHandOpen = index.y < landmarks[6].y;

    updateMovement(index, false, isHandOpen);
    drawDot(state.smoothX, state.smoothY);

  }