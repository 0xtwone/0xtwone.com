// Conway's Game of Life — EVA-flavored background
(function () {
  const canvas = document.getElementById('gol-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const CELL = 6;     // cell size in px
  const GAP = 2;      // gap between cells
  const STEP = CELL + GAP;
  const TICK = 380;   // ms per generation

  let cols = 0, rows = 0;
  let grid = [];
  let nextGrid = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    cols = Math.ceil(canvas.width / STEP);
    rows = Math.ceil(canvas.height / STEP);
    grid = new Array(cols * rows);
    nextGrid = new Array(cols * rows);
    seed();
  }

  function seed() {
    for (let i = 0; i < grid.length; i++) {
      grid[i] = Math.random() < 0.18 ? 1 : 0;
    }
  }

  function idx(x, y) {
    return ((y + rows) % rows) * cols + ((x + cols) % cols);
  }

  function step() {
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let n = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            n += grid[idx(x + dx, y + dy)];
          }
        }
        const alive = grid[idx(x, y)];
        nextGrid[idx(x, y)] = (alive && (n === 2 || n === 3)) || (!alive && n === 3) ? 1 : 0;
      }
    }
    const tmp = grid; grid = nextGrid; nextGrid = tmp;
  }

  let aliveCount = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    aliveCount = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (grid[idx(x, y)]) {
          aliveCount++;
          ctx.fillStyle = 'rgba(0, 255, 65, 0.14)';
          ctx.fillRect(x * STEP, y * STEP, CELL, CELL);
        }
      }
    }
  }

  let last = 0;
  let reseedCounter = 0;
  function loop(t) {
    if (t - last > TICK) {
      step();
      draw();
      last = t;
      // if population collapses, reseed
      if (aliveCount < (cols * rows) * 0.02) {
        reseedCounter++;
        if (reseedCounter > 2) { seed(); reseedCounter = 0; }
      } else {
        reseedCounter = 0;
      }
    }
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', () => {
    clearTimeout(window.__golResize);
    window.__golResize = setTimeout(resize, 200);
  });

  resize();
  draw();
  requestAnimationFrame(loop);
})();
