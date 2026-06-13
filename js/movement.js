function updateMovement(index, isPinching, isHandOpen) {
   if (!isHandOpen) {
    return;
   }

   const x = (1 - index.x) * window.innerWidth;
   const y = index.y * window.innerHeight;

   if (state.smoothX === null) {
        state.smoothX = x;
        state.smoothY = y;
    }
        
    state.smoothX += (x - state.smoothX) * 0.2;
    state.smoothY += (y - state.smoothY) * 0.2;

    console.log(state.smoothX);
}