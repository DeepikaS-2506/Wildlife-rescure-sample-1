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
  const startBadge = document.querySelector("#start-badge");
  const startButton = document.querySelector("#start-button");
  const firstAidButton = document.querySelector("#first-aid-touch-button");
  const touchButtons = document.querySelectorAll("[data-move]");
  const levelButtons = document.querySelectorAll("[data-level]");
  const switchInstructions = document.querySelectorAll(".switch-instruction");
  const litterInstructions = document.querySelectorAll(".litter-instruction");
  const levelEyebrow = document.querySelector("#level-eyebrow");
  const levelSubtitle = document.querySelector("#level-subtitle");
  const treatedTotal = document.querySelector("#treated-total");
  const litterCard = document.querySelector("#litter-card");
  const litterCountDisplay = document.querySelector("#litter-count");
  const litterTotalDisplay = document.querySelector("#litter-total");

  const width = canvas.width;
  const height = canvas.height;
  const pointsPerTreatment = 100;
  const pointsPerLitterPickup = 50;
  const missionDurationSeconds = 120;
  const keys = new Set();
  const directions = {
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0]
  };
  const levelConfigs = {
    meadow: {
      eyebrow: "LEVEL 1 · RIVER MEADOW",
      subtitle: "Help the bunny and deer, then reach the rescue van.",
      animalsLabel: "bunny and deer",
      startCopy: "Give both animal friends first aid, then guide them to the safe van.",
      mission: "Give the bunny and deer first aid, then take them to the van!",
      start: { x: 95, y: 270 },
      van: { x: 861, y: 247, finishX: 898, finishY: 275 },
      animals: [
        { name: "Bunny", type: "rabbit", x: 274, y: 154, kitX: 230, kitY: 121, color: "#fff2ce", found: false },
        { name: "Deer fawn", type: "deer", x: 724, y: 230, kitX: 690, kitY: 174, color: "#ffe2c9", found: false }
      ],
      trees: [
    [78, 118, 1.08], [172, 420, .88], [345, 114, .77], [393, 448, 1.03],
    [615, 110, .94], [852, 355, 1.08], [893, 113, .8], [79, 376, .77]
      ],
      bushes: [
    [42, 220, .78], [48, 460, .86], [314, 478, .82], [447, 76, .74],
    [676, 477, .86], [832, 452, .82], [929, 360, .8], [922, 174, .76]
      ],
      rocks: [
    [32, 332, .82], [238, 474, .86], [465, 484, .82],
    [738, 478, .9], [936, 455, .82]
      ],
      flowers: [
    [137, 196, "#ffdf63"], [205, 319, "#ff8ba4"], [315, 268, "#f7f1df"],
    [288, 421, "#ffcf5e"], [281, 89, "#f39ac5"], [433, 115, "#ffed79"],
    [474, 245, "#fff5dc"], [644, 198, "#f58cac"], [682, 362, "#ffda62"],
    [796, 277, "#fff1bd"], [882, 421, "#ff95ad"], [785, 425, "#f8f2d5"],
    [131, 344, "#f28eb0"], [336, 359, "#ffe56b"], [711, 112, "#fff1bd"],
    [769, 382, "#ff99ae"], [462, 433, "#f6f0dc"], [250, 82, "#ff9bb0"]
      ],
      switches: [],
      litter: []
    },
    grove: {
      eyebrow: "LEVEL 2 · TWILIGHT GROVE",
      subtitle: "Help the owl, bunny, and fawn through the glowing grove.",
      animalsLabel: "owl, bunny, and fawn",
      startCopy: "Help three forest friends, try the glowing switches, then reach the rescue van.",
      mission: "Rescue the owl, bunny, and fawn, then reach the van!",
      start: { x: 72, y: 455 },
      van: { x: 845, y: 69, finishX: 882, finishY: 94 },
      animals: [
        { name: "Bunny", type: "rabbit", x: 205, y: 390, kitX: 167, kitY: 365, color: "#fff2ce", found: false },
        { name: "Little owl", type: "owl", x: 452, y: 200, kitX: 407, kitY: 171, color: "#e5dcff", found: false },
        { name: "Deer fawn", type: "deer", x: 686, y: 368, kitX: 729, kitY: 340, color: "#ffe2c9", found: false }
      ],
      trees: [
        [100, 120, .95], [274, 76, .82], [435, 91, .86], [662, 91, .93],
        [910, 300, 1.02], [870, 454, .91], [552, 485, .84], [322, 490, .89], [73, 302, .83]
      ],
      bushes: [
        [48, 188, .8], [151, 92, .74], [372, 112, .73], [779, 108, .78],
        [926, 333, .82], [788, 474, .8], [478, 463, .73], [87, 509, .72]
      ],
      rocks: [
        [37, 397, .8], [245, 286, .8], [543, 116, .76], [752, 480, .83], [923, 420, .74]
      ],
      flowers: [
        [142, 315, "#d8bcff"], [292, 417, "#f6d973"], [348, 227, "#ffc4df"],
        [510, 340, "#a9e8d2"], [604, 154, "#f5d477"], [769, 366, "#d8bcff"],
        [806, 217, "#ffc4df"], [186, 485, "#a9e8d2"], [598, 431, "#f5d477"]
      ],
      switches: [
        { name: "Mushroom lights", x: 332, y: 314, effect: "mushrooms", active: false },
        { name: "Fireflies", x: 778, y: 252, effect: "fireflies", active: false }
      ],
      litter: []
    },
    snow: {
      eyebrow: "LEVEL 3 · SNOWY PINE TRAIL",
      subtitle: "Help the fox, owl, and turtle along the snowy forest trail.",
      animalsLabel: "fox, owl, and turtle",
      startCopy: "Give three winter friends first aid, then follow the snowy trail to the rescue van.",
      mission: "Rescue the fox, owl, and turtle, then reach the van!",
      start: { x: 72, y: 455 },
      van: { x: 845, y: 414, finishX: 882, finishY: 440 },
      animals: [
        { name: "Snow fox", type: "fox", x: 220, y: 175, kitX: 176, kitY: 145, color: "#ffe1d1", found: false },
        { name: "Little owl", type: "owl", x: 460, y: 360, kitX: 418, kitY: 331, color: "#e5dcff", found: false },
        { name: "Turtle", type: "turtle", x: 710, y: 170, kitX: 752, kitY: 141, color: "#d8f0d0", found: false }
      ],
      trees: [
        [70, 100, .98], [250, 70, .85], [420, 90, .92], [700, 74, .94],
        [900, 115, .88], [930, 260, .84], [80, 285, .86], [325, 484, .88],
        [550, 500, .83], [765, 450, .9]
      ],
      bushes: [
        [132, 82, .78], [335, 108, .75], [580, 92, .8], [842, 99, .77],
        [928, 375, .82], [185, 477, .76], [440, 470, .8], [598, 472, .75], [42, 300, .78]
      ],
      rocks: [
        [36, 220, .8], [345, 122, .76], [570, 470, .82], [939, 132, .78]
      ],
      flowers: [],
      switches: [],
      litter: []
    },
    autumn: {
      eyebrow: "LEVEL 4 · AUTUMN RIVER CROSSING",
      subtitle: "Help four woodland friends across the easy bridge trail.",
      animalsLabel: "fox, owl, deer, and turtle",
      startCopy: "Give four woodland friends first aid and follow the wide trail across the bridge.",
      mission: "Rescue the fox, owl, deer, and turtle, then reach the van!",
      start: { x: 72, y: 455 },
      van: { x: 845, y: 414, finishX: 882, finishY: 440 },
      animals: [
        { name: "Fox", type: "fox", x: 220, y: 385, kitX: 179, kitY: 355, color: "#ffe1d1", found: false },
        { name: "Little owl", type: "owl", x: 355, y: 155, kitX: 313, kitY: 126, color: "#e5dcff", found: false },
        { name: "Deer fawn", type: "deer", x: 642, y: 155, kitX: 685, kitY: 126, color: "#ffe2c9", found: false },
        { name: "Turtle", type: "turtle", x: 735, y: 390, kitX: 777, kitY: 361, color: "#d8f0d0", found: false }
      ],
      trees: [
        [88, 92, .92], [227, 79, .84], [388, 78, .82], [585, 82, .88],
        [808, 91, .88], [908, 182, .8], [925, 331, .84], [892, 500, .76],
        [520, 492, .86], [330, 493, .8], [145, 490, .85], [54, 272, .78]
      ],
      bushes: [
        [42, 190, .8], [304, 102, .75], [700, 91, .79], [848, 160, .74],
        [932, 406, .8], [810, 493, .75], [625, 462, .76], [395, 460, .74], [121, 474, .72]
      ],
      rocks: [
        [160, 280, .75], [300, 103, .78], [552, 421, .8], [816, 223, .76]
      ],
      flowers: [
        [105, 315, "#eebd4d"], [273, 452, "#cf7650"], [444, 190, "#e7a24b"],
        [547, 358, "#d46d56"], [773, 284, "#edc45c"], [868, 383, "#d98547"]
      ],
      switches: [],
      litter: []
    },
    canopy: {
      eyebrow: "LEVEL 5 · RAINBOW CANOPY GARDEN",
      subtitle: "Help five forest friends and clean up their colorful garden.",
      animalsLabel: "fox, turtle, owl, deer, and bunny",
      startCopy: "Give five friends first aid, collect five pieces of litter, then reach the rescue van.",
      mission: "Rescue five friends, collect all five pieces of litter, then reach the van!",
      start: { x: 72, y: 455 },
      van: { x: 845, y: 69, finishX: 882, finishY: 94 },
      animals: [
        { name: "Fox", type: "fox", x: 170, y: 390, kitX: 133, kitY: 361, color: "#ffe1d1", found: false },
        { name: "Turtle", type: "turtle", x: 325, y: 250, kitX: 283, kitY: 221, color: "#d8f0d0", found: false },
        { name: "Little owl", type: "owl", x: 490, y: 390, kitX: 532, kitY: 361, color: "#e5dcff", found: false },
        { name: "Deer fawn", type: "deer", x: 650, y: 245, kitX: 692, kitY: 216, color: "#ffe2c9", found: false },
        { name: "Bunny", type: "rabbit", x: 800, y: 365, kitX: 758, kitY: 336, color: "#fff2ce", found: false }
      ],
      trees: [
        [90, 95, .9], [220, 80, .8], [440, 82, .85], [675, 84, .9], [900, 180, .9],
        [910, 460, .9], [655, 485, .85], [430, 485, .9], [238, 465, .8],
        [65, 280, .82], [355, 128, .72], [930, 225, .8]
      ],
      bushes: [
        [142, 83, .78], [302, 103, .76], [560, 91, .8], [770, 93, .76],
        [944, 240, .78], [944, 414, .8], [580, 478, .74], [333, 477, .78], [43, 325, .76]
      ],
      rocks: [
        [44, 192, .75], [260, 155, .72], [385, 443, .8], [606, 108, .75], [824, 485, .75]
      ],
      flowers: [
        [98, 315, "#ff7fa4"], [260, 315, "#ffd75e"], [393, 220, "#b999ed"],
        [445, 436, "#79d7c6"], [590, 365, "#ff89b5"], [719, 304, "#ffe16b"],
        [854, 280, "#bb9beb"], [146, 475, "#7bd6b1"], [552, 155, "#ff9d67"],
        [755, 450, "#ff93af"], [326, 115, "#f2db66"]
      ],
      switches: [],
      litter: [
        { name: "plastic bottle", type: "bottle", x: 244, y: 333, cleaned: false },
        { name: "snack wrapper", type: "wrapper", x: 430, y: 322, cleaned: false },
        { name: "drink can", type: "can", x: 579, y: 323, cleaned: false },
        { name: "paper cup", type: "cup", x: 740, y: 304, cleaned: false },
        { name: "plastic bag", type: "bag", x: 840, y: 246, cleaned: false }
      ]
    }
  };
  let currentLevel = levelConfigs.meadow;
  let animalDetails = currentLevel.animals;
  let trees = currentLevel.trees;
  let bushes = currentLevel.bushes;
  let rocks = currentLevel.rocks;
  let flowers = currentLevel.flowers;
  let switches = currentLevel.switches;
  let litter = currentLevel.litter;
  let ranger = { ...currentLevel.start };
  let rescued = 0;
  let litterCleaned = 0;
  let score = 0;
  let remainingSeconds = missionDurationSeconds;
  let nearbyTarget = null;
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

  function drawLitter(item) {
    if (item.cleaned) return;
    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.fillStyle = "rgba(49, 89, 69, .16)";
    ctx.beginPath(); ctx.ellipse(0, 10, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
    if (item.type === "bottle") {
      ctx.fillStyle = "#69bfd2";
      ctx.beginPath(); ctx.roundRect(-5, -8, 10, 17, 3); ctx.fill();
      ctx.fillRect(-3, -12, 6, 5);
      ctx.fillStyle = "#f4d45c";
      ctx.fillRect(-3, -13, 6, 2);
      ctx.fillStyle = "rgba(255,255,255,.7)";
      ctx.fillRect(1, -5, 2, 8);
    } else if (item.type === "wrapper") {
      ctx.fillStyle = "#ec79a6";
      ctx.beginPath(); ctx.moveTo(-12, -6); ctx.lineTo(-8, -9); ctx.lineTo(-4, -6); ctx.lineTo(1, -9); ctx.lineTo(6, -6); ctx.lineTo(12, -8); ctx.lineTo(10, 7); ctx.lineTo(4, 9); ctx.lineTo(-2, 6); ctx.lineTo(-8, 9); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#ffe16b";
      ctx.fillRect(-6, -2, 12, 3);
    } else if (item.type === "can") {
      ctx.fillStyle = "#e47562";
      ctx.beginPath(); ctx.roundRect(-7, -9, 14, 18, 3); ctx.fill();
      ctx.fillStyle = "#f5e1bd";
      ctx.fillRect(-6, -6, 12, 2);
      ctx.fillStyle = "#9dc8d0";
      ctx.fillRect(-5, 6, 10, 2);
    } else if (item.type === "cup") {
      ctx.fillStyle = "#fff4d9";
      ctx.beginPath(); ctx.moveTo(-7, -8); ctx.lineTo(7, -8); ctx.lineTo(5, 9); ctx.lineTo(-5, 9); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#d78660";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-7, -7); ctx.lineTo(7, -7); ctx.stroke();
      ctx.fillStyle = "#e9817a";
      ctx.fillRect(1, -13, 2, 7);
    } else {
      ctx.fillStyle = "#a9c969";
      ctx.beginPath(); ctx.moveTo(-10, -5); ctx.quadraticCurveTo(-9, -11, -3, -8); ctx.quadraticCurveTo(0, -13, 4, -8); ctx.quadraticCurveTo(12, -8, 10, 1); ctx.lineTo(7, 9); ctx.lineTo(-7, 9); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#588b56";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(-3, -5, 4, Math.PI, 0); ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = "#fffdf6";
    ctx.beginPath(); ctx.arc(item.x + 12, item.y - 10, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#d96f58";
    ctx.font = "700 10px 'DM Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("!", item.x + 12, item.y - 6);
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

  function drawMeadowPath() {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(100, 270);
    ctx.bezierCurveTo(170, 270, 184, 176, 274, 154);
    ctx.bezierCurveTo(380, 165, 475, 294, 565, 294);
    ctx.bezierCurveTo(625, 294, 650, 220, 724, 230);
    ctx.bezierCurveTo(790, 236, 858, 248, 898, 275);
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
  }

  function drawGroveTree(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(12, 31, 39, .25)";
    ctx.beginPath(); ctx.ellipse(1, 26, 34, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#795543";
    ctx.fillRect(-6, 8, 12, 28);
    ctx.fillStyle = "#315c50";
    ctx.beginPath(); ctx.arc(0, -6, 27, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#477565";
    ctx.beginPath(); ctx.arc(-14, -15, 17, 0, Math.PI * 2); ctx.arc(13, -11, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#6b9272";
    ctx.beginPath(); ctx.arc(-7, -21, 10, 0, Math.PI * 2); ctx.arc(12, -7, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#b7d88e";
    ctx.beginPath(); ctx.arc(-14, -19, 3, 0, Math.PI * 2); ctx.arc(7, -13, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawSnowPine(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(57, 91, 103, .14)";
    ctx.beginPath(); ctx.ellipse(0, 30, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#795c48";
    ctx.fillRect(-5, 5, 10, 30);
    for (let tier = 0; tier < 3; tier += 1) {
      const top = -34 + tier * 20;
      const halfWidth = 19 + tier * 8;
      ctx.fillStyle = tier % 2 ? "#3c756c" : "#32675f";
      ctx.beginPath();
      ctx.moveTo(0, top);
      ctx.lineTo(-halfWidth, top + 32);
      ctx.lineTo(halfWidth, top + 32);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#eff8f5";
      ctx.beginPath();
      ctx.moveTo(0, top);
      ctx.lineTo(-halfWidth * .72, top + 23);
      ctx.lineTo(-halfWidth * .25, top + 18);
      ctx.lineTo(0, top + 24);
      ctx.lineTo(halfWidth * .32, top + 17);
      ctx.lineTo(halfWidth * .69, top + 23);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSnowBush(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(73, 110, 117, .14)";
    ctx.beginPath(); ctx.ellipse(0, 11, 28, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#4b8177";
    ctx.beginPath();
    ctx.arc(-15, 2, 12, 0, Math.PI * 2);
    ctx.arc(-3, -5, 14, 0, Math.PI * 2);
    ctx.arc(11, -3, 13, 0, Math.PI * 2);
    ctx.arc(20, 3, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f3f8f2";
    ctx.beginPath();
    ctx.ellipse(-4, -12, 10, 4, -.1, 0, Math.PI * 2);
    ctx.ellipse(12, -9, 8, 3, .1, 0, Math.PI * 2);
    ctx.ellipse(-19, -4, 6, 3, -.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawAutumnTree(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(77, 74, 43, .14)";
    ctx.beginPath(); ctx.ellipse(1, 26, 32, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#79533b";
    ctx.beginPath(); ctx.moveTo(-7, 7); ctx.lineTo(-5, 34); ctx.lineTo(7, 34); ctx.lineTo(6, 7); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#a57547";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 15); ctx.lineTo(-13, 1); ctx.moveTo(1, 13); ctx.lineTo(14, -1); ctx.stroke();
    ctx.fillStyle = "#bd6540";
    ctx.beginPath(); ctx.arc(0, -4, 25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#df8744";
    ctx.beginPath(); ctx.arc(-13, -13, 15, 0, Math.PI * 2); ctx.arc(12, -10, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#efb84d";
    ctx.beginPath(); ctx.arc(-6, -19, 11, 0, Math.PI * 2); ctx.arc(12, -2, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f3d16b";
    ctx.beginPath(); ctx.arc(-12, -22, 3.5, 0, Math.PI * 2); ctx.arc(5, -12, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawAutumnBush(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(74, 72, 43, .14)";
    ctx.beginPath(); ctx.ellipse(0, 10, 27, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#a9513d";
    ctx.beginPath(); ctx.arc(-15, 2, 11, 0, Math.PI * 2); ctx.arc(-3, -5, 14, 0, Math.PI * 2); ctx.arc(11, -3, 13, 0, Math.PI * 2); ctx.arc(20, 2, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e49a42";
    ctx.beginPath(); ctx.arc(-8, -11, 7, 0, Math.PI * 2); ctx.arc(9, -10, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f1c759";
    ctx.beginPath(); ctx.arc(-15, 1, 2.5, 0, Math.PI * 2); ctx.arc(15, 0, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawAutumnBackground() {
    const autumn = ctx.createLinearGradient(0, 0, 0, height);
    autumn.addColorStop(0, "#e8c780");
    autumn.addColorStop(.5, "#c8d08c");
    autumn.addColorStop(1, "#a9c77f");
    ctx.fillStyle = autumn;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(201, 127, 65, .25)";
    ctx.beginPath(); ctx.ellipse(70, 87, 255, 115, -.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(221, 165, 79, .29)";
    ctx.beginPath(); ctx.ellipse(910, 478, 280, 116, .1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffe6a0";
    ctx.beginPath(); ctx.arc(818, 67, 25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255, 235, 172, .36)";
    ctx.beginPath(); ctx.arc(818, 67, 42, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "rgba(248, 231, 174, .38)";
    ctx.beginPath(); ctx.ellipse(283, 243, 219, 167, -.08, 0, Math.PI * 2); ctx.fill();
    [[175, 71], [271, 118], [666, 112], [759, 213], [307, 453], [602, 442], [860, 308], [107, 214]].forEach(([x, y], i) => {
      ctx.fillStyle = i % 2 ? "rgba(210, 111, 58, .54)" : "rgba(239, 177, 69, .62)";
      ctx.beginPath(); ctx.ellipse(x, y, 4, 2.5, i % 2 ? -.6 : .4, 0, Math.PI * 2); ctx.fill();
    });
  }

  function drawAutumnRiver() {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(-25, 280);
    ctx.bezierCurveTo(165, 230, 320, 326, 480, 280);
    ctx.bezierCurveTo(640, 234, 795, 332, 985, 274);
    ctx.strokeStyle = "#8daf75";
    ctx.lineWidth = 142;
    ctx.stroke();
    ctx.strokeStyle = "#55afb0";
    ctx.lineWidth = 116;
    ctx.stroke();
    ctx.strokeStyle = "#91d0c3";
    ctx.lineWidth = 80;
    ctx.stroke();
    ctx.strokeStyle = "rgba(240, 255, 226, .75)";
    ctx.lineWidth = 3;
    [[95, 254], [228, 276], [347, 297], [614, 258], [758, 286], [879, 281]].forEach(([x, y]) => {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 13, y - 5, x + 26, y); ctx.stroke();
    });
    ctx.restore();
  }

  function drawAutumnBridge() {
    ctx.save();
    ctx.translate(480, 280);
    ctx.fillStyle = "rgba(68, 74, 46, .22)";
    ctx.beginPath(); ctx.ellipse(0, 6, 47, 79, 0, 0, Math.PI * 2); ctx.fill();
    roundedRect(-34, -73, 68, 146, 9, "#765039");
    roundedRect(-29, -70, 58, 140, 7, "#c58b4f");
    for (let y = -58; y <= 58; y += 18) {
      ctx.fillStyle = y % 2 ? "#e5b46d" : "#d49a59";
      ctx.fillRect(-27, y, 54, 3);
    }
    ctx.fillStyle = "#8c5e3d";
    ctx.fillRect(-38, -73, 7, 146);
    ctx.fillRect(31, -73, 7, 146);
    ctx.strokeStyle = "#91613d";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-36, -65); ctx.lineTo(36, -65); ctx.moveTo(-36, 65); ctx.lineTo(36, 65); ctx.stroke();
    ctx.restore();
  }

  function drawCanopyTree(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(54, 97, 77, .14)";
    ctx.beginPath(); ctx.ellipse(0, 27, 33, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#79543e";
    ctx.beginPath(); ctx.moveTo(-6, 8); ctx.lineTo(-5, 35); ctx.lineTo(7, 35); ctx.lineTo(6, 8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#9c6c47";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 17); ctx.lineTo(-13, 1); ctx.moveTo(1, 15); ctx.lineTo(15, -2); ctx.stroke();
    ctx.fillStyle = "#32866a";
    ctx.beginPath(); ctx.arc(0, -4, 25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#49a878";
    ctx.beginPath(); ctx.arc(-14, -12, 15, 0, Math.PI * 2); ctx.arc(13, -10, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f08caa";
    ctx.beginPath(); ctx.arc(-6, -19, 10, 0, Math.PI * 2); ctx.arc(12, -3, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f4d45e";
    ctx.beginPath(); ctx.arc(-14, -20, 3, 0, Math.PI * 2); ctx.arc(5, -12, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawCanopyBush(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(54, 97, 77, .14)";
    ctx.beginPath(); ctx.ellipse(0, 10, 28, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#318268";
    ctx.beginPath(); ctx.arc(-15, 2, 11, 0, Math.PI * 2); ctx.arc(-3, -5, 14, 0, Math.PI * 2); ctx.arc(11, -3, 13, 0, Math.PI * 2); ctx.arc(20, 2, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e985a8";
    ctx.beginPath(); ctx.arc(-8, -11, 7, 0, Math.PI * 2); ctx.arc(9, -10, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffe16b";
    ctx.beginPath(); ctx.arc(-15, 1, 2.5, 0, Math.PI * 2); ctx.arc(15, 0, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawCanopyBackground() {
    const garden = ctx.createLinearGradient(0, 0, 0, height);
    garden.addColorStop(0, "#a9e3b8");
    garden.addColorStop(.52, "#c8e99e");
    garden.addColorStop(1, "#82d0ad");
    ctx.fillStyle = garden;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(87, 190, 141, .3)";
    ctx.beginPath(); ctx.ellipse(55, 96, 263, 123, -.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(130, 212, 171, .42)";
    ctx.beginPath(); ctx.ellipse(915, 470, 290, 119, .1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffdc72";
    ctx.beginPath(); ctx.arc(812, 68, 25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255, 231, 153, .34)";
    ctx.beginPath(); ctx.arc(812, 68, 43, 0, Math.PI * 2); ctx.fill();
    drawCloud(198, 60, .75);
    drawCloud(695, 105, .58);

    ctx.fillStyle = "rgba(55, 167, 162, .7)";
    ctx.beginPath(); ctx.ellipse(484, 101, 96, 34, -.08, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(157, 229, 213, .9)";
    ctx.beginPath(); ctx.ellipse(484, 97, 82, 26, -.08, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(239, 255, 211, .8)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(484, 97, 47, 12, -.08, .1, 2.8); ctx.stroke();

    [[129, 165], [285, 208], [399, 118], [575, 190], [742, 164], [872, 228], [125, 286], [593, 470], [867, 441]].forEach(([x, y], i) => {
      ctx.fillStyle = ["#ff8eac", "#ffd75e", "#8dcee2", "#b794e8"][i % 4];
      ctx.beginPath(); ctx.arc(x, y, i % 3 === 0 ? 5 : 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff3bb";
      ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill();
    });
  }

  function drawCanopyPath() {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(72, 455);
    ctx.bezierCurveTo(100, 440, 120, 385, 170, 390);
    ctx.bezierCurveTo(250, 395, 260, 265, 325, 250);
    ctx.bezierCurveTo(395, 235, 425, 365, 490, 390);
    ctx.bezierCurveTo(555, 415, 590, 260, 650, 245);
    ctx.bezierCurveTo(720, 230, 735, 360, 800, 365);
    ctx.bezierCurveTo(865, 370, 850, 175, 882, 94);
    ctx.strokeStyle = "#68a883";
    ctx.lineWidth = 70;
    ctx.stroke();
    ctx.strokeStyle = "#e4c477";
    ctx.lineWidth = 62;
    ctx.stroke();
    ctx.strokeStyle = "#fff0b0";
    ctx.lineWidth = 50;
    ctx.stroke();
    ctx.setLineDash([3, 18]);
    ctx.strokeStyle = "rgba(255, 255, 234, .82)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  function drawGroveBackground() {
    const grove = ctx.createLinearGradient(0, 0, 0, height);
    grove.addColorStop(0, "#426d64");
    grove.addColorStop(.52, "#588071");
    grove.addColorStop(1, "#385e57");
    ctx.fillStyle = grove;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(30, 62, 59, .58)";
    ctx.beginPath(); ctx.ellipse(32, 113, 235, 155, -.12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(930, 110, 250, 158, .1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(116, 153, 111, .36)";
    ctx.beginPath(); ctx.ellipse(100, 465, 280, 122, -.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(890, 484, 270, 120, .1, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#f4e3a8";
    ctx.beginPath(); ctx.arc(815, 72, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(244, 227, 168, .17)";
    ctx.beginPath(); ctx.arc(815, 72, 43, 0, Math.PI * 2); ctx.fill();
    [[130, 73], [355, 54], [521, 73], [708, 129], [928, 91], [891, 327], [362, 176], [93, 220]].forEach(([x, y], i) => {
      ctx.fillStyle = i % 2 ? "rgba(255, 242, 190, .8)" : "rgba(205, 235, 188, .8)";
      ctx.beginPath(); ctx.arc(x, y, i % 3 === 0 ? 2 : 1.4, 0, Math.PI * 2); ctx.fill();
    });

    ctx.fillStyle = "rgba(62, 110, 98, .83)";
    ctx.beginPath(); ctx.ellipse(510, 458, 79, 37, -.08, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#6cb4a8";
    ctx.beginPath(); ctx.ellipse(510, 454, 70, 29, -.08, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(209, 242, 213, .75)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(510, 454, 44, 13, -.08, .1, 2.6); ctx.stroke();
  }

  function drawSnowBackground() {
    const snow = ctx.createLinearGradient(0, 0, 0, height);
    snow.addColorStop(0, "#b8dce7");
    snow.addColorStop(.55, "#e5f0ec");
    snow.addColorStop(1, "#c9e2e0");
    ctx.fillStyle = snow;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#8eb7c1";
    ctx.beginPath();
    ctx.moveTo(0, 233); ctx.lineTo(128, 83); ctx.lineTo(239, 225);
    ctx.lineTo(376, 67); ctx.lineTo(535, 234); ctx.lineTo(680, 91);
    ctx.lineTo(831, 231); ctx.lineTo(929, 112); ctx.lineTo(960, 151);
    ctx.lineTo(960, 340); ctx.lineTo(0, 340); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f2f8f2";
    [[128, 83, 239, 225], [376, 67, 535, 234], [680, 91, 831, 231], [929, 112, 960, 151]].forEach(([peakX, peakY, baseX, baseY]) => {
      ctx.beginPath();
      ctx.moveTo(peakX, peakY); ctx.lineTo(peakX - 28, peakY + 36);
      ctx.lineTo(peakX - 5, peakY + 30); ctx.lineTo(peakX + 13, peakY + 49);
      ctx.lineTo(peakX + 31, peakY + 36); ctx.lineTo(baseX, baseY);
      ctx.closePath(); ctx.fill();
    });

    ctx.fillStyle = "rgba(255, 255, 248, .66)";
    ctx.beginPath(); ctx.ellipse(52, 382, 270, 93, -.08, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(912, 357, 270, 104, .1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff1bd";
    ctx.beginPath(); ctx.arc(815, 73, 25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255, 241, 189, .28)";
    ctx.beginPath(); ctx.arc(815, 73, 43, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "rgba(111, 178, 191, .65)";
    ctx.beginPath(); ctx.ellipse(493, 102, 91, 27, -.08, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(231, 248, 249, .85)";
    ctx.beginPath(); ctx.ellipse(493, 98, 79, 20, -.08, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(143, 192, 198, .8)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(493, 98, 48, 9, -.08, .2, 2.8); ctx.stroke();
    [[158, 53], [305, 137], [594, 53], [749, 163], [890, 205], [58, 191], [842, 412], [484, 270]].forEach(([x, y], i) => {
      ctx.fillStyle = i % 2 ? "rgba(255, 255, 255, .86)" : "rgba(255, 255, 248, .65)";
      ctx.beginPath(); ctx.arc(x, y, i % 3 === 0 ? 2 : 1.4, 0, Math.PI * 2); ctx.fill();
    });
  }

  function drawMushrooms(lightsOn) {
    [[365, 157], [548, 105], [827, 384], [171, 264], [565, 429], [753, 458]].forEach(([x, y]) => {
      if (lightsOn) {
        ctx.fillStyle = "rgba(255, 224, 152, .19)";
        ctx.beginPath(); ctx.arc(x, y, 27, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#e7d3b0";
      ctx.fillRect(x - 3, y - 1, 6, 12);
      ctx.fillStyle = lightsOn ? "#f5b889" : "#b77e80";
      ctx.beginPath(); ctx.ellipse(x, y - 2, 12, 6, 0, Math.PI, Math.PI * 2); ctx.fill();
      ctx.fillStyle = lightsOn ? "#fff0bc" : "#d8b6a4";
      ctx.beginPath(); ctx.arc(x - 4, y - 4, 1.5, 0, Math.PI * 2); ctx.arc(x + 4, y - 4, 1.5, 0, Math.PI * 2); ctx.fill();
    });
  }

  function drawFireflies(on) {
    if (!on) return;
    [[125, 246], [292, 120], [376, 434], [518, 276], [621, 142], [752, 328], [842, 311], [900, 221], [603, 472]].forEach(([x, y], i) => {
      ctx.fillStyle = "rgba(255, 236, 145, .2)";
      ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = i % 2 ? "#fff2a1" : "#d9f3a5";
      ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
    });
  }

  function drawEnvironmentSwitch(environmentSwitch) {
    ctx.save();
    ctx.translate(environmentSwitch.x, environmentSwitch.y);
    ctx.fillStyle = "rgba(19, 43, 40, .25)";
    ctx.beginPath(); ctx.ellipse(0, 12, 18, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#8b694a";
    ctx.fillRect(-3, -15, 6, 26);
    ctx.fillStyle = "#d9c79d";
    ctx.beginPath(); ctx.roundRect(-14, -25, 28, 19, 6); ctx.fill();
    ctx.fillStyle = environmentSwitch.active ? "#f5c95c" : "#859d89";
    ctx.beginPath(); ctx.arc(0, -16, 6, 0, Math.PI * 2); ctx.fill();
    if (environmentSwitch.active) {
      ctx.fillStyle = "rgba(255, 230, 145, .25)";
      ctx.beginPath(); ctx.arc(0, -16, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f5c95c";
      ctx.beginPath(); ctx.arc(0, -16, 5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#fff9e8";
    ctx.font = "700 9px 'DM Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(environmentSwitch.name, 0, 25);
    ctx.restore();
  }

  function drawGrovePath() {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(72, 455);
    ctx.bezierCurveTo(126, 450, 151, 388, 205, 390);
    ctx.bezierCurveTo(298, 394, 351, 243, 452, 200);
    ctx.bezierCurveTo(548, 160, 590, 341, 686, 368);
    ctx.bezierCurveTo(773, 392, 812, 160, 882, 94);
    ctx.strokeStyle = "#8a7563";
    ctx.lineWidth = 68;
    ctx.stroke();
    ctx.strokeStyle = "#c4aa82";
    ctx.lineWidth = 60;
    ctx.stroke();
    ctx.strokeStyle = "#e7d4a9";
    ctx.lineWidth = 50;
    ctx.stroke();
    ctx.setLineDash([3, 17]);
    ctx.strokeStyle = "rgba(255, 249, 218, .72)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  function drawSnowPath() {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(72, 455);
    ctx.bezierCurveTo(95, 348, 148, 225, 220, 175);
    ctx.bezierCurveTo(304, 119, 388, 321, 460, 360);
    ctx.bezierCurveTo(560, 412, 639, 225, 710, 170);
    ctx.bezierCurveTo(798, 104, 848, 321, 882, 440);
    ctx.strokeStyle = "#9bb9c0";
    ctx.lineWidth = 72;
    ctx.stroke();
    ctx.strokeStyle = "#e4ece8";
    ctx.lineWidth = 64;
    ctx.stroke();
    ctx.strokeStyle = "#fff8e4";
    ctx.lineWidth = 52;
    ctx.stroke();
    ctx.setLineDash([3, 18]);
    ctx.strokeStyle = "rgba(157, 193, 197, .78)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  function drawAutumnPath() {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(72, 455);
    ctx.bezierCurveTo(130, 450, 155, 390, 220, 385);
    ctx.bezierCurveTo(295, 380, 278, 202, 355, 155);
    ctx.bezierCurveTo(420, 116, 425, 246, 480, 280);
    ctx.bezierCurveTo(535, 314, 548, 177, 642, 155);
    ctx.bezierCurveTo(735, 170, 660, 325, 735, 390);
    ctx.bezierCurveTo(805, 445, 850, 440, 882, 440);
    ctx.strokeStyle = "#86694c";
    ctx.lineWidth = 72;
    ctx.stroke();
    ctx.strokeStyle = "#c29c65";
    ctx.lineWidth = 64;
    ctx.stroke();
    ctx.strokeStyle = "#f3d9a0";
    ctx.lineWidth = 52;
    ctx.stroke();
    ctx.setLineDash([3, 18]);
    ctx.strokeStyle = "rgba(255, 248, 216, .78)";
    ctx.lineWidth = 3;
    ctx.stroke();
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
    if (currentLevel === levelConfigs.meadow) {
      const meadow = ctx.createLinearGradient(0, 0, 0, height);
      meadow.addColorStop(0, "#a9d77c");
      meadow.addColorStop(.52, "#b8df86");
      meadow.addColorStop(1, "#9ed073");
      ctx.fillStyle = meadow;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#a4cf78";
      ctx.beginPath(); ctx.ellipse(80, 74, 240, 102, -.08, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#b2da80";
      ctx.beginPath(); ctx.ellipse(910, 468, 248, 105, -.15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffdc75";
      ctx.beginPath(); ctx.arc(818, 63, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255, 239, 177, .45)";
      ctx.beginPath(); ctx.arc(818, 63, 38, 0, Math.PI * 2); ctx.fill();
      drawCloud(198, 55, .8);
      drawCloud(700, 91, .62);
      ctx.fillStyle = "rgba(255, 246, 184, .24)";
      ctx.beginPath(); ctx.ellipse(320, 260, 335, 195, -.04, 0, Math.PI * 2); ctx.fill();
      drawRiver();
      drawBridge();
    } else if (currentLevel === levelConfigs.grove) {
      drawGroveBackground();
      drawMushrooms(switches[0].active);
      drawFireflies(switches[1].active);
    } else if (currentLevel === levelConfigs.snow) {
      drawSnowBackground();
    } else if (currentLevel === levelConfigs.autumn) {
      drawAutumnBackground();
      drawAutumnRiver();
      drawAutumnBridge();
    } else {
      drawCanopyBackground();
    }

    const meadowTufts = [
      [111, 252, "#6eaa52"], [228, 390, "#81b854"], [301, 144, "#72aa4f"],
      [350, 308, "#72a84e"], [420, 182, "#77ad50"],
      [708, 306, "#80b651"],
      [825, 318, "#74aa50"], [280, 475, "#79ae51"], [116, 434, "#7bb154"]
    ];
    const groveTufts = [
      [125, 275, "#a7c58c"], [303, 185, "#b2cb91"], [384, 356, "#9dbd8b"],
      [522, 255, "#b5d098"], [627, 425, "#a8c68a"], [810, 325, "#b0c88e"]
    ];
    const canopyTufts = [
      [113, 278, "#63aa70"], [292, 177, "#7bbd78"], [404, 417, "#57a783"],
      [562, 226, "#80ba65"], [702, 442, "#55a77c"], [860, 325, "#6ab46d"]
    ];
    const grassTufts = currentLevel === levelConfigs.meadow
      ? meadowTufts
      : currentLevel === levelConfigs.grove ? groveTufts
        : currentLevel === levelConfigs.canopy ? canopyTufts : [];
    bushes.forEach(bush => {
      if (currentLevel === levelConfigs.snow) drawSnowBush(bush[0], bush[1], bush[2]);
      else if (currentLevel === levelConfigs.autumn) drawAutumnBush(bush[0], bush[1], bush[2]);
      else if (currentLevel === levelConfigs.canopy) drawCanopyBush(bush[0], bush[1], bush[2]);
      else drawBush(bush[0], bush[1], bush[2]);
    });
    rocks.forEach(rock => drawRock(rock[0], rock[1], rock[2]));
    grassTufts.forEach(([x, y, color]) => drawGrassTuft(x, y, color));
    flowers.forEach(([x, y, color]) => drawFlower(x, y, color));
    trees.forEach(tree => {
      if (currentLevel === levelConfigs.meadow) drawTree(tree[0], tree[1], tree[2]);
      else if (currentLevel === levelConfigs.grove) drawGroveTree(tree[0], tree[1], tree[2]);
      else if (currentLevel === levelConfigs.snow) drawSnowPine(tree[0], tree[1], tree[2]);
      else if (currentLevel === levelConfigs.autumn) drawAutumnTree(tree[0], tree[1], tree[2]);
      else drawCanopyTree(tree[0], tree[1], tree[2]);
    });
    if (currentLevel === levelConfigs.meadow) drawMeadowPath();
    else if (currentLevel === levelConfigs.grove) drawGrovePath();
    else if (currentLevel === levelConfigs.snow) drawSnowPath();
    else if (currentLevel === levelConfigs.autumn) drawAutumnPath();
    else drawCanopyPath();

    drawVan();
    switches.forEach(drawEnvironmentSwitch);
    animalDetails.forEach(drawFirstAidKit);
    litter.forEach(drawLitter);
    animalDetails.forEach(drawAnimal);
    drawRanger();
  }

  function drawVan() {
    const { x, y } = currentLevel.van;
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
    } else if (animal.type === "owl") {
      drawOwl();
    } else if (animal.type === "fox") {
      drawFox();
    } else if (animal.type === "turtle") {
      drawTurtle();
    } else {
      drawDeer();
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

  function drawOwl() {
    ctx.fillStyle = "#986e58";
    ctx.beginPath(); ctx.ellipse(-10, -13, 9, 13, -.15, 0, Math.PI * 2); ctx.ellipse(10, -13, 9, 13, .15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ad8161";
    ctx.beginPath(); ctx.ellipse(0, 3, 18, 19, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f3dfb8";
    ctx.beginPath(); ctx.ellipse(0, 7, 11, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f7e8ce";
    ctx.beginPath(); ctx.arc(-7, -9, 8, 0, Math.PI * 2); ctx.arc(7, -9, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fffdf2";
    ctx.beginPath(); ctx.arc(-7, -9, 5, 0, Math.PI * 2); ctx.arc(7, -9, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#485348";
    ctx.beginPath(); ctx.arc(-7, -9, 2, 0, Math.PI * 2); ctx.arc(7, -9, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e9ae51";
    ctx.beginPath(); ctx.moveTo(-3, -3); ctx.lineTo(3, -3); ctx.lineTo(0, 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#e9ae51";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-6, 20); ctx.lineTo(-8, 23); ctx.moveTo(6, 20); ctx.lineTo(8, 23); ctx.stroke();
    drawBandage(10, 10, .45);
  }

  function drawFox() {
    ctx.fillStyle = "#d77846";
    ctx.beginPath();
    ctx.moveTo(8, 8);
    ctx.quadraticCurveTo(22, 3, 21, 17);
    ctx.quadraticCurveTo(14, 24, 5, 16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#fff1df";
    ctx.beginPath(); ctx.arc(17, 15, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#c96b3d";
    ctx.beginPath(); ctx.ellipse(0, 10, 15, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f4c38f";
    ctx.beginPath(); ctx.ellipse(-8, 18, 3, 5, -.2, 0, Math.PI * 2); ctx.ellipse(8, 18, 3, 5, .2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#d77846";
    ctx.beginPath();
    ctx.moveTo(-12, -14); ctx.lineTo(-14, -29); ctx.lineTo(-4, -20);
    ctx.lineTo(3, -21); ctx.lineTo(14, -29); ctx.lineTo(12, -13);
    ctx.arc(0, -8, 14, 0, Math.PI);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f2b2a1";
    ctx.beginPath(); ctx.moveTo(-11, -19); ctx.lineTo(-12, -25); ctx.lineTo(-7, -21); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(7, -21); ctx.lineTo(12, -25); ctx.lineTo(11, -19); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fff3e1";
    ctx.beginPath(); ctx.ellipse(0, -4, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#37443b";
    ctx.beginPath(); ctx.arc(-5, -10, 1.5, 0, Math.PI * 2); ctx.arc(5, -10, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#69483c";
    ctx.beginPath(); ctx.arc(0, -5, 2, 0, Math.PI * 2); ctx.fill();
    drawBandage(-10, 11, -.4);
  }

  function drawTurtle() {
    ctx.fillStyle = "#719f62";
    ctx.beginPath(); ctx.ellipse(0, 9, 18, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#4d8052";
    ctx.beginPath(); ctx.ellipse(0, 5, 15, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#9dc47b";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-12, 4); ctx.lineTo(12, 4); ctx.moveTo(0, -6); ctx.lineTo(0, 16);
    ctx.moveTo(-8, -3); ctx.lineTo(-5, 13); ctx.moveTo(8, -3); ctx.lineTo(5, 13); ctx.stroke();
    ctx.fillStyle = "#76a96a";
    ctx.beginPath();
    ctx.arc(-14, 18, 4, 0, Math.PI * 2); ctx.arc(14, 18, 4, 0, Math.PI * 2);
    ctx.arc(-14, 0, 4, 0, Math.PI * 2); ctx.arc(14, 0, 4, 0, Math.PI * 2);
    ctx.arc(0, -11, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff9e8";
    ctx.beginPath(); ctx.arc(-4, -13, 3, 0, Math.PI * 2); ctx.arc(4, -13, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#39463b";
    ctx.beginPath(); ctx.arc(-4, -13, 1.2, 0, Math.PI * 2); ctx.arc(4, -13, 1.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#4c6a49";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, -8, 3, .15, Math.PI - .15); ctx.stroke();
    drawBandage(10, 6, .35);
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

  function getMissionProgressMessage() {
    const animalsDone = rescued === animalDetails.length;
    const litterDone = litterCleaned === litter.length;
    if (animalsDone && !litterDone) return "Animals safe! Collect all litter, then reach the van.";
    if (!animalsDone && litterDone && litter.length) return "Forest cleaned! Help the remaining animals, then reach the van.";
    if (animalsDone && litterDone) return "All done! Take everyone to the rescue van!";
    return currentLevel.mission;
  }

  function chooseLevel(levelId) {
    currentLevel = levelConfigs[levelId];
    if (!currentLevel) return;
    animalDetails = currentLevel.animals;
    trees = currentLevel.trees;
    bushes = currentLevel.bushes;
    rocks = currentLevel.rocks;
    flowers = currentLevel.flowers;
    switches = currentLevel.switches;
    litter = currentLevel.litter;
    ranger = { ...currentLevel.start };
    animalDetails.forEach(animal => { animal.found = false; });
    switches.forEach(environmentSwitch => { environmentSwitch.active = false; });
    litter.forEach(item => { item.cleaned = false; });
    rescued = 0;
    litterCleaned = 0;
    score = 0;
    remainingSeconds = missionDurationSeconds;
    nearbyTarget = null;
    complete = false;
    started = false;
    keys.clear();
    counter.textContent = "0";
    treatedTotal.textContent = ` of ${animalDetails.length} treated`;
    litterCountDisplay.textContent = "0";
    litterTotalDisplay.textContent = String(litter.length);
    litterCard.hidden = litter.length === 0;
    scoreDisplay.textContent = "0";
    updateTimerDisplay();
    firstAidButton.disabled = true;
    firstAidButton.textContent = "🩹 Interact";
    message.textContent = currentLevel.mission;
    tip.textContent = "Find each animal and bring them to the van!";
    tip.classList.add("is-hidden");
    levelEyebrow.textContent = currentLevel.eyebrow;
    levelSubtitle.textContent = currentLevel.subtitle;
    startBadge.textContent = `🌲  ${currentLevel.eyebrow}`;
    startCopy.textContent = currentLevel.startCopy;
    const cleanupDescription = litter.length ? ` and pick up all ${litter.length} pieces of litter` : "";
    canvas.setAttribute("aria-label", `${currentLevel.eyebrow}. Help ${currentLevel.animalsLabel}, give them first aid${cleanupDescription}, then reach the rescue van.`);
    levelButtons.forEach(button => {
      const selected = button.dataset.level === levelId;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    switchInstructions.forEach(instruction => { instruction.hidden = levelId !== "grove"; });
    litterInstructions.forEach(instruction => { instruction.hidden = litter.length === 0; });
    startScreen.hidden = false;
    startScreen.classList.remove("is-complete");
    startTitle.textContent = "Ready, Ranger?";
    startButton.innerHTML = "<span aria-hidden=\"true\">🌿</span> Start Rescue";
    restartButton.hidden = true;
    gameCard.classList.remove("is-playing");
    drawWorld();
  }

  function endMission() {
    if (!started) return;
    started = false;
    keys.clear();
    firstAidButton.disabled = true;
    const litterSummary = litter.length ? ` You picked up ${litterCleaned} of ${litter.length} pieces of litter.` : "";
    const messageText = `Time is up! Mission failed. You rescued ${rescued} of ${animalDetails.length} animals.${litterSummary}`;
    message.textContent = messageText;
    tip.textContent = messageText;
    tip.classList.remove("is-hidden");
    startScreen.hidden = false;
    startScreen.classList.add("is-complete");
    startTitle.textContent = "Mission failed!";
    startCopy.textContent = `Time ran out before the rescue was finished. You helped ${rescued} of ${animalDetails.length} animals.${litterSummary} Try again when you’re ready.`;
    startButton.textContent = "Try Again";
    restartButton.hidden = false;
  }

  function checkRescues() {
    const litterDone = litterCleaned === litter.length;
    if (!complete && rescued === animalDetails.length && litterDone &&
        Math.hypot(ranger.x - currentLevel.van.finishX, ranger.y - currentLevel.van.finishY) < 60) {
      complete = true;
      started = false;
      keys.clear();
      firstAidButton.disabled = true;
      announce("Hooray! Everyone is safe. You’re a wildlife hero!");
      message.textContent = "Hooray! Everyone is safe. You’re a wildlife hero!";
      startScreen.hidden = false;
      startScreen.classList.add("is-complete");
      restartButton.hidden = false;
      const nextLevel = currentLevel === levelConfigs.meadow
        ? { number: 2, name: "Twilight Grove" }
        : currentLevel === levelConfigs.grove
          ? { number: 3, name: "Snowy Pine Trail" }
          : currentLevel === levelConfigs.snow
            ? { number: 4, name: "Autumn River Crossing" }
            : currentLevel === levelConfigs.autumn
              ? { number: 5, name: "Rainbow Canopy Garden" }
              : null;
      const levelNumber = nextLevel ? nextLevel.number - 1 : 3;
      startTitle.textContent = nextLevel ? `Level ${levelNumber} complete!` : "You’re a wildlife hero!";
      const completionSummary = litter.length
        ? `All ${animalDetails.length} animals are safe, all ${litter.length} litter items are collected, and you reached the van.`
        : "All animals are safe and you reached the rescue van.";
      startCopy.textContent = nextLevel
        ? `${completionSummary} Ready to explore ${nextLevel.name}?`
        : `${completionSummary} Ready to play again?`;
      startButton.textContent = nextLevel ? `Play Level ${nextLevel.number}` : "Play Again";
    } else if (!complete) {
      message.textContent = getMissionProgressMessage();
    }
  }

  function getNearbyTarget() {
    let nearest = null;
    let nearestDistance = 52;
    for (const animal of animalDetails) {
      if (animal.found) continue;
      const distance = Math.hypot(ranger.x - animal.x, ranger.y - animal.y);
      if (distance < nearestDistance) {
        nearest = { type: "animal", item: animal };
        nearestDistance = distance;
      }
    }
    for (const environmentSwitch of switches) {
      const distance = Math.hypot(ranger.x - environmentSwitch.x, ranger.y - environmentSwitch.y);
      if (distance < nearestDistance) {
        nearest = { type: "switch", item: environmentSwitch };
        nearestDistance = distance;
      }
    }
    for (const item of litter) {
      if (item.cleaned) continue;
      const distance = Math.hypot(ranger.x - item.x, ranger.y - item.y);
      if (distance < nearestDistance) {
        nearest = { type: "litter", item };
        nearestDistance = distance;
      }
    }
    return nearest;
  }

  function updateNearbyPrompt() {
    const target = getNearbyTarget();
    firstAidButton.disabled = !started || !target;
    firstAidButton.textContent = target && target.type === "switch"
      ? "✨ Switch"
      : target && target.type === "litter" ? "🧹 Clean" : "🩹 Interact";
    if (target && nearbyTarget && target.type === nearbyTarget.type && target.item === nearbyTarget.item) {
      return;
    }

    nearbyTarget = target;
    if (target && target.type === "animal") {
      const prompt = `Press E to give the ${target.item.name} first aid!`;
      message.textContent = prompt;
      tip.textContent = prompt;
      tip.classList.remove("is-hidden");
    } else if (target && target.type === "switch") {
      const action = target.item.active ? "turn off" : "turn on";
      const prompt = `Press E to ${action} ${target.item.name.toLowerCase()}!`;
      message.textContent = prompt;
      tip.textContent = prompt;
      tip.classList.remove("is-hidden");
    } else if (target && target.type === "litter") {
      const prompt = `Press E to pick up the ${target.item.name}!`;
      message.textContent = prompt;
      tip.textContent = prompt;
      tip.classList.remove("is-hidden");
    } else {
      message.textContent = getMissionProgressMessage();
      tip.classList.add("is-hidden");
    }
  }

  function interactWithNearbyTarget() {
    if (!started) return;
    const target = getNearbyTarget();
    if (!target) {
      const messageText = litter.length
        ? "Move close to an animal or litter to interact!"
        : switches.length ? "Move close to an animal or grove switch to interact!" : "Move close to an animal to give first aid!";
      announce(messageText);
      return;
    }

    if (target.type === "switch") {
      target.item.active = !target.item.active;
      const state = target.item.active ? "on" : "off";
      nearbyTarget = null;
      drawWorld();
      announce(`${target.item.name} are ${state}! The walking paths stay open.`);
      updateNearbyPrompt();
      return;
    }

    if (target.type === "litter") {
      target.item.cleaned = true;
      litterCleaned += 1;
      score += pointsPerLitterPickup;
      nearbyTarget = null;
      litterCountDisplay.textContent = String(litterCleaned);
      scoreDisplay.textContent = String(score);
      firstAidButton.disabled = true;
      firstAidButton.textContent = "🩹 Interact";
      announce(`Great cleanup! You picked up the ${target.item.name}. +${pointsPerLitterPickup} points!`);
      checkRescues();
      return;
    }

    const animal = target.item;
    animal.found = true;
    rescued += 1;
    score += pointsPerTreatment;
    nearbyTarget = null;
    counter.textContent = String(rescued);
    scoreDisplay.textContent = String(score);
    firstAidButton.disabled = true;
    firstAidButton.textContent = "🩹 Interact";
    announce(`First aid complete! ${animal.name} feels better! +${pointsPerTreatment} points!`);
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
    ranger = { ...currentLevel.start };
    rescued = 0;
    score = 0;
    remainingSeconds = missionDurationSeconds;
    nearbyTarget = null;
    complete = false;
    started = true;
    animalDetails.forEach(animal => { animal.found = false; });
    switches.forEach(environmentSwitch => { environmentSwitch.active = false; });
    litter.forEach(item => { item.cleaned = false; });
    litterCleaned = 0;
    counter.textContent = "0";
    litterCountDisplay.textContent = "0";
    scoreDisplay.textContent = "0";
    updateTimerDisplay();
    firstAidButton.disabled = true;
    firstAidButton.textContent = "🩹 Interact";
    message.textContent = currentLevel.mission;
    tip.textContent = "Find each animal and bring them to the van!";
    tip.classList.remove("is-hidden");
    startScreen.hidden = true;
    startScreen.classList.remove("is-complete");
    startTitle.textContent = "Ready, Ranger?";
    startCopy.textContent = currentLevel.startCopy;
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
      interactWithNearbyTarget();
    }
  });
  document.addEventListener("keyup", event => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    keys.delete(key);
  });
  window.addEventListener("blur", () => keys.clear());
  restartButton.addEventListener("click", restart);
  startButton.addEventListener("click", () => {
    if (complete && currentLevel === levelConfigs.meadow) chooseLevel("grove");
    else if (complete && currentLevel === levelConfigs.grove) chooseLevel("snow");
    else if (complete && currentLevel === levelConfigs.snow) chooseLevel("autumn");
    else if (complete && currentLevel === levelConfigs.autumn) chooseLevel("canopy");
    restart();
  });
  firstAidButton.addEventListener("click", interactWithNearbyTarget);
  levelButtons.forEach(button => button.addEventListener("click", () => chooseLevel(button.dataset.level)));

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
  chooseLevel("meadow");
  animationId = window.requestAnimationFrame(frame);
  window.addEventListener("pagehide", () => window.cancelAnimationFrame(animationId));
})();
