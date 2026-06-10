let closeBtn;

function startHandTracking() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("cameraView").style.display = "block";
    document.getElementById("close").style.display = "block";
    closeBtn = document.getElementById("close");
    startCamera();
}

async function startCamera() {
      try {
          const stream = await navigator.mediaDevices.getUserMedia({
              video: true
          });
          const video = document.getElementById("video");
          video.srcObject = stream;
          video.onloadeddata = () => { initHandTracking(video); }
      } catch (error) {
          alert("Camera permission denied or not available");
          console.error(error);
      }
  }

  function closeCamera() {
      const video = document.getElementById("video");
      const stream = video.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
      video.srcObject = null;
      document.getElementById("cameraView").style.display = "none";
      document.getElementById("close").style.display = "none";
      document.getElementById("menu").style.display = "block";
  }