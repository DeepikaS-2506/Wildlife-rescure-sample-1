(() => {
  const canvas = document.querySelector("#game-canvas");
  const ctx = canvas.getContext("2d");
  const counter = document.querySelector("#rescued-count");
  const message = document.querySelector("#mission-message");
  const tip = document.querySelector("#scene-tip");
  const restartButton = document.querySelector("#restart-button");
  const touchButtons = document.querySelectorAll("[data-move]");

  const width = canvas.width;
  const height = canvas.height;
  const keys = new Set();
  const directions = {
    ArrowUp: [0, -1], w: [0, -1],
    ArrowDown: [0, 1], s: [0, 1],
    ArrowLeft: [-1, 0], a: [-1, 0],
    ArrowRight: [1, 0], d: [1, 0]
  };
  const animalDetails = [
    { name: "Bunny", emoji: "🐰", x: 254, y: 174, color: "#fff2ce", found: false },
    { name: "Fox", emoji: "🦊", x: 512, y: 374, color: "#ffe2c9", found: false },
    { name: "Bear cub", emoji: "🐻", x: 744, y: 168, color: "#f4e4cc", found: false }
  ];
  const trees = [
    [78, 118, 1.08], [172, 420, .88], [345, 114, .77], [393, 448, 1.03],
    [615, 110, .94], [852, 355, 1.08], [893, 113, .8], [79, 376, .77]
  ];
  let ranger = { x: 95, y: 270 };
  let rescued = 0;
  let complete = false;
  let lastTime = 0;
  let animationId;
  let tipTimer;

  function roundedRect(x, y, w, h, radius, fill) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fill();
  }

  function drawTree(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "#956f4e";
    ctx.fillRect(-6, 8, 12, 27);
    ctx.fillStyle = "#78a869";
    ctx.beginPath(); ctx.arc(0, -4, 25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#91bc78";
    ctx.beginPath(); ctx.arc(-10, -12, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#a9cb88";
    ctx.beginPath(); ctx.arc(8, -8, 9, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawWorld() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#dcecc7";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#e7f0d7";
    ctx.beginPath();
    ctx.ellipse(476, 266, 407, 222, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#eff3df";
    ctx.beginPath();
    ctx.ellipse(485, 276, 350, 176, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.setLineDash([3, 10]);
    ctx.lineCap = "round";
    ctx.strokeStyle = "#c2d3a9";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(100, 270); ctx.bezierCurveTo(170, 270, 180, 174, 254, 174);
    ctx.moveTo(254, 174); ctx.bezierCurveTo(375, 174, 408, 374, 512, 374);
    ctx.moveTo(512, 374); ctx.bezierCurveTo(625, 374, 632, 168, 744, 168);
    ctx.stroke();
    ctx.restore();

    trees.forEach(tree => drawTree(tree[0], tree[1], tree[2]));

    ctx.fillStyle = "#b8d2a0";
    [[210, 305], [322, 267], [561, 194], [663, 340], [808, 244], [442, 210], [307, 400]].forEach(([x, y], i) => {
      ctx.beginPath(); ctx.arc(x, y, i % 2 ? 3 : 2, 0, Math.PI * 2); ctx.fill();
    });

    drawVan();
    animalDetails.forEach(drawAnimal);
    drawRanger();
  }

  function drawVan() {
    const x = 861, y = 247;
    ctx.save();
    ctx.translate(x, y);
    roundedRect(3, 11, 76, 38, 12, "#d5e9c2");
    roundedRect(0, 5, 65, 38, 11, "#fffdf2");
    roundedRect(43, 9, 21, 17, 5, "#a9d2cd");
    roundedRect(7, 10, 28, 27, 8, "#78a967");
    ctx.fillStyle = "#fffdf2";
    ctx.font = "700 9px 'DM Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("RESCUE", 21, 27);
    ctx.fillStyle = "#e9ab4e";
    ctx.fillRect(67, 25, 5, 7);
    [17, 56].forEach(wheelX => {
      ctx.fillStyle = "#48584a";
      ctx.beginPath(); ctx.arc(wheelX, 44, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#d9e0ca";
      ctx.beginPath(); ctx.arc(wheelX, 44, 3, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
    ctx.fillStyle = "#66865c";
    ctx.font = "700 11px 'DM Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SAFE HOME", x + 37, y + 67);
  }

  function drawAnimal(animal) {
    ctx.save();
    ctx.translate(animal.x, animal.y);
    ctx.globalAlpha = animal.found ? .38 : 1;
    ctx.fillStyle = "rgba(51, 79, 53, .10)";
    ctx.beginPath(); ctx.ellipse(0, 22, 24, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = animal.color;
    ctx.beginPath(); ctx.arc(0, 0, 25, 0, Math.PI * 2); ctx.fill();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "30px 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif";
    ctx.fillText(animal.found ? "💚" : animal.emoji, 0, 1);
    ctx.restore();
    if (!animal.found) {
      ctx.fillStyle = "#597353";
      ctx.font = "700 10px 'DM Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(animal.name, animal.x, animal.y + 43);
      ctx.fillStyle = "#fffdf6";
      ctx.beginPath(); ctx.arc(animal.x + 19, animal.y - 20, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e39c4c";
      ctx.font = "700 13px 'DM Sans', sans-serif";
      ctx.fillText("!", animal.x + 19, animal.y - 15);
    } else {
      ctx.fillStyle = "#597353";
      ctx.font = "700 10px 'DM Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Rescued!", animal.x, animal.y + 43);
    }
  }

  function drawRanger() {
    ctx.save();
    ctx.translate(ranger.x, ranger.y);
    ctx.fillStyle = "rgba(51, 79, 53, .13)";
    ctx.beginPath(); ctx.ellipse(0, 22, 19, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#467f56";
    ctx.beginPath(); ctx.roundRect(-12, -1, 24, 24, 9); ctx.fill();
    ctx.fillStyle = "#f3c37b";
    ctx.beginPath(); ctx.arc(0, -8, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#63894c";
    ctx.beginPath(); ctx.roundRect(-13, -16, 26, 7, 4); ctx.fill();
    ctx.fillStyle = "#fff3cf";
    ctx.fillRect(-9, -18, 18, 3);
    ctx.fillStyle = "#394a3b";
    ctx.beginPath(); ctx.arc(-3, -8, 1, 0, Math.PI * 2); ctx.arc(3, -8, 1, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function announce(text) {
    message.textContent = text;
    tip.textContent = text;
    tip.classList.remove("is-hidden");
    window.clearTimeout(tipTimer);
    tipTimer = window.setTimeout(() => tip.classList.add("is-hidden"), 2300);
  }

  function checkRescues() {
    for (const animal of animalDetails) {
      if (!animal.found && Math.hypot(ranger.x - animal.x, ranger.y - animal.y) < 39) {
        animal.found = true;
        rescued += 1;
        counter.textContent = String(rescued);
        announce(`${animal.name} is safe! Great helping!`);
      }
    }

    if (!complete && rescued === animalDetails.length &&
        Math.hypot(ranger.x - 898, ranger.y - 275) < 60) {
      complete = true;
      announce("Hooray! Everyone is safe. You’re a wildlife hero!");
      message.textContent = "Hooray! Everyone is safe. You’re a wildlife hero!";
    } else if (rescued === animalDetails.length && !complete) {
      message.textContent = "All friends found! Take them to the rescue van →";
    }
  }

  function update(delta) {
    let dx = 0, dy = 0;
    for (const key of keys) {
      const direction = directions[key];
      if (direction) {
        dx += direction[0];
        dy += direction[1];
      }
    }
    if (dx || dy) {
      const length = Math.hypot(dx, dy);
      const speed = 190 * Math.min(delta, 32) / 1000;
      ranger.x = Math.max(24, Math.min(width - 24, ranger.x + dx / length * speed));
      ranger.y = Math.max(45, Math.min(height - 35, ranger.y + dy / length * speed));
      checkRescues();
      tip.classList.add("is-hidden");
    }
  }

  function frame(time) {
    const delta = lastTime ? time - lastTime : 16;
    lastTime = time;
    update(delta);
    drawWorld();
    animationId = window.requestAnimationFrame(frame);
  }

  function restart() {
    ranger = { x: 95, y: 270 };
    rescued = 0;
    complete = false;
    animalDetails.forEach(animal => { animal.found = false; });
    counter.textContent = "0";
    message.textContent = "Let’s find our forest friends!";
    tip.textContent = "Use the arrow keys or WASD to move!";
    tip.classList.remove("is-hidden");
    keys.clear();
  }

  document.addEventListener("keydown", event => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (directions[key]) {
      event.preventDefault();
      keys.add(key);
    }
  });
  document.addEventListener("keyup", event => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    keys.delete(key);
  });
  window.addEventListener("blur", () => keys.clear());
  restartButton.addEventListener("click", restart);

  touchButtons.forEach(button => {
    const keyByDirection = { up: "ArrowUp", down: "ArrowDown", left: "ArrowLeft", right: "ArrowRight" };
    const press = event => {
      event.preventDefault();
      keys.add(keyByDirection[button.dataset.move]);
      button.setPointerCapture(event.pointerId);
    };
    const release = () => keys.delete(keyByDirection[button.dataset.move]);
    button.addEventListener("pointerdown", press);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
  });

  window.addEventListener("resize", drawWorld);
  drawWorld();
  animationId = window.requestAnimationFrame(frame);
  window.addEventListener("pagehide", () => window.cancelAnimationFrame(animationId));
})();
