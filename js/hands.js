let canvas, ctx;
let hands;

function initHandTracking(video) {
   canvas = document.getElementById("overlay");
   ctx = canvas.getContext("2d");
   canvas.width = window.innerWidth;
   canvas.height = window.innerHeight;
   
   hands = new Hands({
     locateFile: (file) => {
       return `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4/${file}`;
     }
   });
   hands.setOptions({
     maxNumHands: 1,
     modelComplexity: 1,
     minDetectionConfidence: 0.7,
     minTrackingConfidence: 0.7
   });
   hands.onResults(onResults);
   async function sendFrame() {
     await hands.send({ image: document.getElementById("video") });
     requestAnimationFrame(sendFrame);
   }
   
   sendFrame();
}