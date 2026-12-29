(() => {
  const canvas = document.querySelector("#game-canvas");
  const ctx = canvas.getContext("2d");
  const counter = document.querySelector("#treated-count");
  const scoreDisplay = document.querySelector("#score-count");
  const timerDisplay = document.querySelector("#countdown-timer");
  const timerCard = document.querySelector("#timer-card");
  const message = document.querySelector("#mission-message");
  const tip = document.querySelector("#scene-tip");
  const restartButton = document.querySelector("#restart-button");
  const gameCard = document.querySelector(".game-card");
  const startScreen = document.querySelector("#start-screen");
  const startTitle = document.querySelector("#start-title");
  const startCopy = document.querySelector("#start-copy");
  const startButton = document.querySelector("#start-button");
  const firstAidButton = document.querySelector("#first-aid-touch-button");
  const touchButtons = document.querySelectorAll("[data-move]");

  const width = canvas.width;
  const height = canvas.height;
  const pointsPerTreatment = 100;
  const missionDurationSeconds = 120;
  const keys = new Set();
  const directions = {
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0]
  };
  const animalDetails = [
    { name: "Bunny", type: "rabbit", x: 274, y: 154, kitX: 317, kitY: 153, color: "#fff2ce", found: false },
    { name: "Deer fawn", type: "deer", x: 490, y: 396, kitX: 443, kitY: 421, color: "#ffe2c9", found: false },
    { name: "Little bird", type: "bird", x: 769, y: 145, kitX: 812, kitY: 109, color: "#f4e4cc", found: false }
  ];
  const trees = [
    [78, 118, 1.08], [172, 420, .88], [345, 114, .77], [393, 448, 1.03],
    [615, 110, .94], [852, 355, 1.08], [893, 113, .8], [79, 376, .77]
  ];
  const bushes = [
    [42, 220, .78], [48, 460, .86], [314, 478, .82], [447, 76, .74],
    [676, 477, .86], [832, 452, .82], [929, 360, .8], [922, 174, .76]
  ];
  const rocks = [
    [32, 332, .82], [238, 474, .86], [465, 484, .82],
    [738, 478, .9], [936, 455, .82]
  ];
  const flowers = [
    [137, 196, "#ffdf63"], [205, 319, "#ff8ba4"], [315, 268, "#f7f1df"],
    [288, 421, "#ffcf5e"], [281, 89, "#f39ac5"], [433, 115, "#ffed79"],
    [474, 245, "#fff5dc"], [644, 198, "#f58cac"], [682, 362, "#ffda62"],
    [796, 277, "#fff1bd"], [882, 421, "#ff95ad"], [785, 425, "#f8f2d5"],
    [131, 344, "#f28eb0"], [336, 359, "#ffe56b"], [711, 112, "#fff1bd"],
    [769, 382, "#ff99ae"], [462, 433, "#f6f0dc"], [230, 114, "#ff9bb0"]
  ];
  let ranger = { x: 95, y: 270 };
  let rescued = 0;
  let score = 0;
  let remainingSeconds = missionDurationSeconds;
  let nearbyAnimal = null;
  let complete = false;
  let started = false;
  let lastTime = 0;
  let animationId;
  let tipTimer;

  function roundedRect(x, y, w, h, radius, fill) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fill();
  }

  function drawFirstAidKit(animal) {
    if (animal.found) return;
    ctx.save();
    ctx.translate(animal.kitX, animal.kitY);
    ctx.fillStyle = "rgba(54, 74, 49, .16)";
    ctx.beginPath(); ctx.ellipse(0, 10, 14, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fffdf2";
    ctx.strokeStyle = "#77936b";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(-12, -8, 24, 17, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e97f6a";
    ctx.beginPath(); ctx.roundRect(-12, -8, 24, 5, 3); ctx.fill();
    ctx.fillStyle = "#f4d0a2";
    ctx.beginPath(); ctx.roundRect(-4, -12, 8, 5, 2); ctx.fill();
    ctx.fillStyle = "#e76f61";
    ctx.fillRect(-2, -2, 4, 9);
    ctx.fillRect(-5, 1, 10, 3);
    ctx.restore();
  }

  function drawTree(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(54, 100, 54, .12)";
    ctx.beginPath(); ctx.ellipse(1, 25, 30, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#8b6045";
    ctx.beginPath(); ctx.moveTo(-7, 7); ctx.lineTo(-5, 33); ctx.lineTo(7, 33); ctx.lineTo(6, 7); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#a97a53";
    ctx.beginPath(); ctx.moveTo(-2, 14); ctx.lineTo(-1, 31); ctx.lineTo(2, 31); ctx.lineTo(1, 14); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#4e914f";
    ctx.beginPath(); ctx.arc(0, -3, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#64a958";
    ctx.beginPath(); ctx.arc(-12, -12, 15, 0, Math.PI * 2); ctx.arc(12, -10, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#83bd62";
    ctx.beginPath(); ctx.arc(-5, -17, 12, 0, Math.PI * 2); ctx.arc(11, -3, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#b0d46b";
    ctx.beginPath(); ctx.arc(-10, -21, 4, 0, Math.PI * 2); ctx.arc(6, -13, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawCloud(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(255, 255, 239, .72)";
    ctx.beginPath();
    ctx.ellipse(0, 7, 34, 10, 0, 0, Math.PI * 2);
    ctx.arc(-15, 1, 12, Math.PI, 0);
    ctx.arc(0, -5, 17, Math.PI, 0);
    ctx.arc(16, 1, 12, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawRiver() {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(567, -24);
    ctx.bezierCurveTo(500, 60, 626, 118, 570, 202);
    ctx.bezierCurveTo(511, 282, 625, 323, 554, 399);
    ctx.bezierCurveTo(500, 470, 576, 511, 520, 564);
    ctx.strokeStyle = "#a8cf87";
    ctx.lineWidth = 94;
    ctx.stroke();
    ctx.strokeStyle = "#61c5c0";
    ctx.lineWidth = 78;
    ctx.stroke();
    ctx.strokeStyle = "#8bd9d1";
    ctx.lineWidth = 53;
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 255, 228, .73)";
    ctx.lineWidth = 3;
    [[538, 72], [589, 157], [540, 229], [589, 355], [532, 451]].forEach(([x, y], i) => {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 13, y - 5, x + 26, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + 32, y - (i % 2 ? 9 : 12), 2.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 228, .7)";
      ctx.fill();
    });
    ctx.restore();
  }

  function drawBridge() {
    ctx.save();
    ctx.translate(565, 294);
    ctx.fillStyle = "rgba(61, 80, 52, .18)";
    ctx.beginPath(); ctx.ellipse(0, 24, 75, 12, 0, 0, Math.PI * 2); ctx.fill();
    roundedRect(-73, -19, 146, 39, 10, "#805a3b");
    roundedRect(-68, -19, 136, 31, 8, "#c88a50");
    for (let x = -56; x <= 56; x += 22) {
      ctx.fillStyle = x % 2 ? "#e5ae69" : "#d99b59";
      ctx.fillRect(x, -16, 3, 25);
    }
    ctx.strokeStyle = "#91613d";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-70, -13); ctx.lineTo(70, -13); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-70, 8); ctx.lineTo(70, 8); ctx.stroke();
    ctx.fillStyle = "#73954e";
    [[-65, -12], [65, -12], [-65, 8], [65, 8]].forEach(([x, y]) => {
      ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  function drawFlower(x, y, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = "#5f9a52";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 3); ctx.lineTo(0, 13); ctx.stroke();
    ctx.fillStyle = "#7aaa54";
    ctx.beginPath(); ctx.ellipse(-4, 8, 4, 2, -.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = color;
    for (let petal = 0; petal < 5; petal += 1) {
      const angle = petal * Math.PI * 2 / 5;
      ctx.beginPath();
      ctx.arc(Math.cos(angle) * 4, Math.sin(angle) * 4, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#f4c64d";
    ctx.beginPath(); ctx.arc(0, 0, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawBush(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(48, 82, 43, .16)";
    ctx.beginPath(); ctx.ellipse(0, 10, 28, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#39784b";
    ctx.beginPath(); ctx.ellipse(0, 2, 27, 15, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#4c9652";
    ctx.beginPath();
    ctx.arc(-16, 0, 12, 0, Math.PI * 2);
    ctx.arc(-4, -7, 14, 0, Math.PI * 2);
    ctx.arc(11, -5, 14, 0, Math.PI * 2);
    ctx.arc(20, 2, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#79b857";
    ctx.beginPath();
    ctx.arc(-8, -11, 7, 0, Math.PI * 2);
    ctx.arc(9, -10, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f4d45f";
    ctx.beginPath(); ctx.arc(-16, 3, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f394a6";
    ctx.beginPath(); ctx.arc(15, -1, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawRock(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(53, 78, 56, .15)";
    ctx.beginPath(); ctx.ellipse(0, 8, 20, 6, 0, 0, Math.PI * 2); ctx.fill();
    const stone = ctx.createLinearGradient(-14, -10, 13, 9);
    stone.addColorStop(0, "#c2b9a2");
    stone.addColorStop(.55, "#918d7d");
    stone.addColorStop(1, "#777d70");
    ctx.fillStyle = stone;
    ctx.strokeStyle = "#747d6d";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-17, 5);
    ctx.lineTo(-14, -4);
    ctx.lineTo(-5, -12);
    ctx.lineTo(7, -11);
    ctx.lineTo(16, -3);
    ctx.lineTo(18, 5);
    ctx.quadraticCurveTo(2, 12, -17, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(239, 230, 202, .58)";
    ctx.beginPath();
    ctx.moveTo(-10, -5);
    ctx.lineTo(-4, -10);
    ctx.lineTo(4, -9);
    ctx.lineTo(-1, -3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawGrassTuft(x, y, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - 5, y); ctx.quadraticCurveTo(x - 7, y - 7, x - 8, y - 9);
    ctx.moveTo(x, y); ctx.quadraticCurveTo(x, y - 8, x + 1, y - 12);
    ctx.moveTo(x + 4, y); ctx.quadraticCurveTo(x + 7, y - 6, x + 9, y - 8);
    ctx.stroke();
  }

  function drawWorld() {
    ctx.clearRect(0, 0, width, height);
    const meadow = ctx.createLinearGradient(0, 0, 0, height);
    meadow.addColorStop(0, "#a9d77c");
    meadow.addColorStop(.52, "#b8df86");
    meadow.addColorStop(1, "#9ed073");
    ctx.fillStyle = meadow;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#a4cf78";
    ctx.beginPath();
    ctx.ellipse(80, 74, 240, 102, -.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#b2da80";
    ctx.beginPath();
    ctx.ellipse(910, 468, 248, 105, -.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffdc75";
    ctx.beginPath(); ctx.arc(818, 63, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255, 239, 177, .45)";
    ctx.beginPath(); ctx.arc(818, 63, 38, 0, Math.PI * 2); ctx.fill();
    drawCloud(198, 55, .8);
    drawCloud(700, 91, .62);

    ctx.fillStyle = "rgba(255, 246, 184, .24)";
    ctx.beginPath();
    ctx.ellipse(320, 260, 335, 195, -.04, 0, Math.PI * 2);
    ctx.fill();
    drawRiver();
    drawBridge();

    const grassTufts = [
      [111, 252, "#6eaa52"], [228, 390, "#81b854"], [301, 144, "#72aa4f"],
      [350, 308, "#72a84e"], [420, 182, "#77ad50"],
      [708, 306, "#80b651"],
      [825, 318, "#74aa50"], [280, 475, "#79ae51"], [116, 434, "#7bb154"]
    ];
    bushes.forEach(bush => drawBush(bush[0], bush[1], bush[2]));
    rocks.forEach(rock => drawRock(rock[0], rock[1], rock[2]));
    grassTufts.forEach(([x, y, color]) => drawGrassTuft(x, y, color));
    flowers.forEach(([x, y, color]) => drawFlower(x, y, color));
    trees.forEach(tree => drawTree(tree[0], tree[1], tree[2]));

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(100, 270);
    ctx.bezierCurveTo(170, 270, 184, 176, 274, 154);
    ctx.bezierCurveTo(375, 174, 408, 374, 490, 396);
    ctx.bezierCurveTo(565, 374, 565, 230, 769, 145);
    ctx.bezierCurveTo(835, 160, 858, 248, 898, 275);
    ctx.strokeStyle = "#98734d";
    ctx.lineWidth = 68;
    ctx.stroke();
    ctx.strokeStyle = "#c5a16b";
    ctx.lineWidth = 60;
    ctx.stroke();
    ctx.strokeStyle = "#ead5a2";
    ctx.lineWidth = 50;
    ctx.stroke();
    ctx.setLineDash([3, 17]);
    ctx.strokeStyle = "rgba(255, 248, 220, .72)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    drawVan();
    animalDetails.forEach(drawFirstAidKit);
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
    ctx.globalAlpha = animal.found ? .48 : 1;
    ctx.fillStyle = "rgba(51, 79, 53, .10)";
    ctx.beginPath(); ctx.ellipse(0, 27, 24, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = animal.color;
    ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fill();
    if (animal.found) {
      ctx.font = "28px 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("💚", 0, 1);
    } else if (animal.type === "rabbit") {
      drawRabbit();
    } else if (animal.type === "deer") {
      drawDeer();
    } else {
      drawBird();
    }
    ctx.restore();
    if (!animal.found) {
      ctx.fillStyle = "#597353";
      ctx.font = "700 10px 'DM Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(animal.name, animal.x, animal.y + 50);
      ctx.fillStyle = "#fffdf6";
      ctx.beginPath(); ctx.arc(animal.x + 24, animal.y - 24, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e39c4c";
      ctx.font = "700 13px 'DM Sans', sans-serif";
      ctx.fillText("!", animal.x + 24, animal.y - 19);
    } else {
      ctx.fillStyle = "#597353";
      ctx.font = "700 10px 'DM Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Rescued!", animal.x, animal.y + 50);
    }
  }

  function drawBandage(x, y, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = "#fff4d9";
    ctx.strokeStyle = "#d2b88a";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(-7, -3.5, 14, 7, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e9a78f";
    ctx.beginPath(); ctx.arc(-3.5, 0, 1, 0, Math.PI * 2); ctx.arc(3.5, 0, 1, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawRabbit() {
    ctx.fillStyle = "#fffaf2";
    ctx.strokeStyle = "#cbbba8";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(-8, -21, 5, 13, -.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(7, -21, 5, 13, .15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#efb0b3";
    ctx.beginPath(); ctx.ellipse(-8, -21, 2, 8, -.15, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(7, -21, 2, 8, .15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fffaf2";
    ctx.beginPath(); ctx.ellipse(0, 10, 14, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -7, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f4c3b9";
    ctx.beginPath(); ctx.arc(-8, -4, 3, 0, Math.PI * 2); ctx.arc(8, -4, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#445044";
    ctx.beginPath(); ctx.arc(-4, -9, 1.4, 0, Math.PI * 2); ctx.arc(4, -9, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e58e91";
    ctx.beginPath(); ctx.arc(0, -5, 2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#9c7567";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, -3); ctx.quadraticCurveTo(-3, 0, -5, -2); ctx.moveTo(0, -3); ctx.quadraticCurveTo(3, 0, 5, -2); ctx.stroke();
    drawBandage(10, 12, -.35);
  }

  function drawDeer() {
    ctx.lineCap = "round";
    ctx.strokeStyle = "#80563e";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-5, -17); ctx.lineTo(-8, -27); ctx.lineTo(-14, -30); ctx.moveTo(-8, -27); ctx.lineTo(-5, -32);
    ctx.moveTo(5, -17); ctx.lineTo(8, -27); ctx.lineTo(14, -30); ctx.moveTo(8, -27); ctx.lineTo(5, -32);
    ctx.stroke();
    ctx.fillStyle = "#c9784e";
    ctx.beginPath(); ctx.ellipse(-13, -14, 7, 4, -.5, 0, Math.PI * 2); ctx.ellipse(13, -14, 7, 4, .5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f1c493";
    ctx.beginPath(); ctx.ellipse(-13, -14, 3, 2, -.5, 0, Math.PI * 2); ctx.ellipse(13, -14, 3, 2, .5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#c9784e";
    ctx.beginPath(); ctx.ellipse(0, 10, 15, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff0d9";
    [[-8, 6], [-2, 2], [5, 5]].forEach(([x, y]) => {
      ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
    });
    ctx.strokeStyle = "#9b5b40";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-8, 16); ctx.lineTo(-8, 22); ctx.moveTo(8, 16); ctx.lineTo(8, 22); ctx.stroke();
    ctx.fillStyle = "#c9784e";
    ctx.beginPath(); ctx.ellipse(0, -8, 12, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f1c493";
    ctx.beginPath(); ctx.ellipse(0, -3, 7, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#445044";
    ctx.beginPath(); ctx.arc(-4, -10, 1.4, 0, Math.PI * 2); ctx.arc(4, -10, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#85543f";
    ctx.beginPath(); ctx.arc(0, -5, 1.8, 0, Math.PI * 2); ctx.fill();
    drawBandage(12, 11, .35);
  }

  function drawBird() {
    ctx.fillStyle = "#6b9db0";
    ctx.beginPath(); ctx.moveTo(-11, 5); ctx.lineTo(-22, 0); ctx.lineTo(-17, 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f2c65f";
    ctx.beginPath(); ctx.ellipse(0, 7, 16, 15, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#6eafad";
    ctx.beginPath(); ctx.ellipse(-7, 8, 8, 10, -.45, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f2c65f";
    ctx.beginPath(); ctx.arc(0, -9, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e89155";
    ctx.beginPath(); ctx.moveTo(10, -10); ctx.lineTo(19, -7); ctx.lineTo(10, -4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#445044";
    ctx.beginPath(); ctx.arc(3, -11, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#efa0a0";
    ctx.beginPath(); ctx.arc(7, -5, 3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#dc8b4b";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-5, 20); ctx.lineTo(-5, 23); ctx.moveTo(4, 20); ctx.lineTo(4, 23); ctx.stroke();
    drawBandage(-8, 8, -.45);
  }

  function drawRanger() {
    ctx.save();
    ctx.translate(ranger.x, ranger.y);
    ctx.fillStyle = "rgba(43, 74, 43, .2)";
    ctx.beginPath(); ctx.ellipse(0, 26, 19, 7, 0, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#79533b";
    ctx.beginPath(); ctx.roundRect(-11, 16, 9, 10, 3); ctx.roundRect(2, 16, 9, 10, 3); ctx.fill();
    ctx.fillStyle = "#efbd64";
    ctx.beginPath(); ctx.roundRect(-12, 22, 11, 5, 2); ctx.roundRect(1, 22, 11, 5, 2); ctx.fill();
    ctx.fillStyle = "#516e43";
    ctx.beginPath(); ctx.roundRect(-10, 8, 9, 12, 3); ctx.roundRect(1, 8, 9, 12, 3); ctx.fill();

    ctx.fillStyle = "#a85f3e";
    ctx.beginPath(); ctx.roundRect(9, -6, 10, 22, 4); ctx.fill();
    ctx.fillStyle = "#d78955";
    ctx.beginPath(); ctx.roundRect(11, -9, 8, 15, 3); ctx.fill();
    ctx.fillStyle = "#e7b666";
    ctx.beginPath(); ctx.roundRect(-16, -1, 7, 18, 4); ctx.roundRect(9, -1, 7, 18, 4); ctx.fill();
    ctx.fillStyle = "#436f48";
    ctx.beginPath(); ctx.roundRect(-17, -3, 9, 12, 4); ctx.roundRect(8, -3, 9, 12, 4); ctx.fill();
    ctx.fillStyle = "#f2c88f";
    ctx.beginPath(); ctx.arc(-12.5, 16, 4, 0, Math.PI * 2); ctx.arc(12.5, 16, 4, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#286342";
    ctx.beginPath(); ctx.roundRect(-12, -5, 24, 19, 7); ctx.fill();
    ctx.fillStyle = "#478b55";
    ctx.beginPath(); ctx.roundRect(-9, -4, 18, 16, 5); ctx.fill();
    ctx.fillStyle = "#eed181";
    ctx.fillRect(-7, 1, 14, 2);
    ctx.fillStyle = "#f5f0d7";
    ctx.beginPath(); ctx.arc(0, -1, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#dfaa48";
    ctx.beginPath(); ctx.arc(0, -1, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#316a43";
    ctx.beginPath(); ctx.arc(0, 8, 1.2, 0, Math.PI * 2); ctx.arc(0, 12, 1.2, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#f3c78f";
    ctx.fillRect(-3, -11, 6, 7);
    ctx.fillStyle = "#e8b37c";
    ctx.beginPath(); ctx.arc(-10, -19, 3, 0, Math.PI * 2); ctx.arc(10, -19, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f5ce99";
    ctx.beginPath(); ctx.ellipse(0, -19, 10, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#79513b";
    ctx.beginPath(); ctx.arc(-7, -25, 4, Math.PI, Math.PI * 1.5); ctx.arc(7, -25, 4, Math.PI * 1.5, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#36483d";
    ctx.beginPath(); ctx.arc(-3.5, -20, 1.25, 0, Math.PI * 2); ctx.arc(3.5, -20, 1.25, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#a95f4c";
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, -17.5, 3, .2, Math.PI - .2); ctx.stroke();

    ctx.fillStyle = "#426f42";
    ctx.beginPath(); ctx.roundRect(-14, -33, 28, 10, 5); ctx.fill();
    ctx.fillStyle = "#63934d";
    ctx.beginPath(); ctx.ellipse(0, -34, 12, 6, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-16, -25, 32, 4, 2); ctx.fill();
    ctx.fillStyle = "#f2d074";
    ctx.fillRect(-8, -25, 16, 2);
    ctx.fillStyle = "#fff2cc";
    ctx.beginPath(); ctx.arc(0, -30, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function announce(text) {
    message.textContent = text;
    tip.textContent = text;
    tip.classList.remove("is-hidden");
    window.clearTimeout(tipTimer);
    tipTimer = window.setTimeout(() => tip.classList.add("is-hidden"), 2300);
  }

  function updateTimerDisplay() {
    const totalSeconds = Math.ceil(remainingSeconds);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    timerDisplay.textContent = `${minutes}:${seconds}`;
    timerCard.classList.toggle("is-low", remainingSeconds <= 30);
  }

  function endMission() {
    if (!started) return;
    started = false;
    keys.clear();
    firstAidButton.disabled = true;
    const messageText = "Time is up! You can try the rescue mission again.";
    message.textContent = messageText;
    tip.textContent = messageText;
    tip.classList.remove("is-hidden");
    startScreen.hidden = false;
    startScreen.classList.add("is-complete");
    startTitle.textContent = "Time’s up, Ranger!";
    startCopy.textContent = "The forest friends still need your help. Ready to try again?";
    startButton.textContent = "Try Again";
  }

  function checkRescues() {
    if (!complete && rescued === animalDetails.length &&
        Math.hypot(ranger.x - 898, ranger.y - 275) < 60) {
      complete = true;
      started = false;
      keys.clear();
      firstAidButton.disabled = true;
      announce("Hooray! Everyone is safe. You’re a wildlife hero!");
      message.textContent = "Hooray! Everyone is safe. You’re a wildlife hero!";
      startScreen.hidden = false;
      startScreen.classList.add("is-complete");
      startTitle.textContent = "You’re a wildlife hero!";
      startCopy.textContent = "All 3 forest friends are safe and sound. Ready for another adventure?";
      startButton.textContent = "Play Again";
    } else if (rescued === animalDetails.length && !complete) {
      message.textContent = "First aid done! Take everyone to the rescue van!";
    }
  }

  function getNearbyAnimal() {
    let nearest = null;
    let nearestDistance = 50;
    for (const animal of animalDetails) {
      if (animal.found) continue;
      const distance = Math.hypot(ranger.x - animal.x, ranger.y - animal.y);
      if (distance < nearestDistance) {
        nearest = animal;
        nearestDistance = distance;
      }
    }
    return nearest;
  }

  function updateNearbyPrompt() {
    const animal = getNearbyAnimal();
    firstAidButton.disabled = !started || !animal;
    if (animal === nearbyAnimal) {
      if (!animal) tip.classList.add("is-hidden");
      return;
    }

    nearbyAnimal = animal;
    if (animal) {
      const prompt = `Press E to give the ${animal.name} first aid!`;
      message.textContent = prompt;
      tip.textContent = prompt;
      tip.classList.remove("is-hidden");
    } else {
      message.textContent = rescued === animalDetails.length
        ? "First aid done! Take everyone to the rescue van!"
        : "Find all 3 animals and give them first aid!";
      tip.classList.add("is-hidden");
    }
  }

  function giveFirstAidToNearbyAnimal() {
    if (!started) return;
    const animal = getNearbyAnimal();
    if (!animal) {
      announce("Move close to an animal to give first aid!");
      return;
    }

    animal.found = true;
    rescued += 1;
    score += pointsPerTreatment;
    nearbyAnimal = null;
    counter.textContent = String(rescued);
    scoreDisplay.textContent = String(score);
    firstAidButton.disabled = true;
    announce(`First aid complete! ${animal.name} feels better! +${pointsPerTreatment} points!`);
    if (rescued === animalDetails.length) {
      message.textContent = "First aid done! Take everyone to the rescue van!";
    }
    checkRescues();
  }

  function blocksPlayer(x, y) {
    const playerRadius = 11;
    const hitsTree = trees.some(([treeX, treeY, scale]) => {
      if (Math.hypot(x - treeX, y - (treeY - 3)) < 25 * scale + playerRadius) {
        return true;
      }

      const left = treeX - 7 * scale;
      const right = treeX + 7 * scale;
      const top = treeY + 7 * scale;
      const bottom = treeY + 34 * scale;
      const nearestX = Math.max(left, Math.min(right, x));
      const nearestY = Math.max(top, Math.min(bottom, y));
      return Math.hypot(x - nearestX, y - nearestY) < playerRadius;
    });
    const hitsRock = rocks.some(([rockX, rockY, scale]) =>
      Math.hypot(x - rockX, y - rockY) < 18 * scale + playerRadius
    );
    return hitsTree || hitsRock;
  }

  function update(delta) {
    if (!started) return;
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
      const nextX = Math.max(24, Math.min(width - 24, ranger.x + dx / length * speed));
      const nextY = Math.max(45, Math.min(height - 35, ranger.y + dy / length * speed));
      if (!blocksPlayer(nextX, ranger.y)) ranger.x = nextX;
      if (!blocksPlayer(ranger.x, nextY)) ranger.y = nextY;
      updateNearbyPrompt();
      checkRescues();
    }
  }

  function frame(time) {
    const delta = lastTime ? time - lastTime : 16;
    lastTime = time;
    if (started) {
      remainingSeconds = Math.max(0, remainingSeconds - delta / 1000);
      updateTimerDisplay();
      if (remainingSeconds === 0) endMission();
    }
    update(delta);
    drawWorld();
    animationId = window.requestAnimationFrame(frame);
  }

  function restart() {
    ranger = { x: 95, y: 270 };
    rescued = 0;
    score = 0;
    remainingSeconds = missionDurationSeconds;
    nearbyAnimal = null;
    complete = false;
    started = true;
    animalDetails.forEach(animal => { animal.found = false; });
    counter.textContent = "0";
    scoreDisplay.textContent = "0";
    updateTimerDisplay();
    firstAidButton.disabled = true;
    message.textContent = "Give all 3 animals first aid and take them to the rescue van!";
    tip.textContent = "Find each animal and bring them to the van!";
    tip.classList.remove("is-hidden");
    startScreen.hidden = true;
    startScreen.classList.remove("is-complete");
    startTitle.textContent = "Ready, Ranger?";
    startCopy.textContent = "Give all 3 animal friends first aid, then guide them to the safe van.";
    startButton.innerHTML = "<span aria-hidden=\"true\">🌿</span> Start Rescue";
    restartButton.hidden = false;
    gameCard.classList.add("is-playing");
    keys.clear();
  }

  document.addEventListener("keydown", event => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (directions[key]) {
      event.preventDefault();
      if (started) keys.add(key);
    } else if (key === "e" && started && !event.repeat) {
      event.preventDefault();
      giveFirstAidToNearbyAnimal();
    }
  });
  document.addEventListener("keyup", event => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    keys.delete(key);
  });
  window.addEventListener("blur", () => keys.clear());
  restartButton.addEventListener("click", restart);
  startButton.addEventListener("click", restart);
  firstAidButton.addEventListener("click", giveFirstAidToNearbyAnimal);

  touchButtons.forEach(button => {
    const keyByDirection = { up: "ArrowUp", down: "ArrowDown", left: "ArrowLeft", right: "ArrowRight" };
    const press = event => {
      event.preventDefault();
      if (!started) return;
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
