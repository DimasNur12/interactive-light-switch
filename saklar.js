function saklar(action, lamp) {
  const lampu = document.getElementById(`lampu${lamp}`);
  lampu.src = action === "on" ? "asset/image/on.gif" : "asset/image/off.gif";
}

function semuaLampu(action) {
  for (let i = 1; i <= 3; i++) {
    saklar(action, i);
  }
}

function randomLampu() {
  for (let i = 1; i <= 3; i++) {
    const randomAction = Math.random() > 0.5 ? "on" : "off";
    saklar(randomAction, i);
  }
}
