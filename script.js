const URL = "model/";

let model, webcam, predictionEl;

async function setup() {
  const modelURL = URL + "model.json";
  const metadataURL = URL + "metadata.json";

  model = await tmImage.load(modelURL, metadataURL);

  webcam = new tmImage.Webcam(320, 240, true);
  await webcam.setup();
  await webcam.play();
  document.getElementById("webcam").replaceWith(webcam.canvas);

  predictionEl = document.getElementById("prediction");
  window.requestAnimationFrame(loop);
}

async function loop() {
  webcam.update();
  const predictions = await model.predict(webcam.canvas);
  const top = predictions.reduce((a, b) => a.probability > b.probability ? a : b);
  predictionEl.innerText = `${top.className} — ${(top.probability * 100).toFixed(1)}%`;
  window.requestAnimationFrame(loop);
}

setup();
