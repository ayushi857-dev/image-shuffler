    const GRADIENTS = [
      "linear-gradient(135deg,#f472b6,#fb7185)",
      "linear-gradient(135deg,#38bdf8,#6366f1)",
      "linear-gradient(135deg,#34d399,#06b6d4)",
      "linear-gradient(135deg,#facc15,#f97316)",
      "linear-gradient(135deg,#a78bfa,#ec4899)",
      "linear-gradient(135deg,#22d3ee,#3b82f6)",
      "linear-gradient(135deg,#fb923c,#e11d48)",
      "linear-gradient(135deg,#84cc16,#14b8a6)",
      "linear-gradient(135deg,#c084fc,#6366f1)",
      "linear-gradient(135deg,#f43f5e,#a855f7)",
      "linear-gradient(135deg,#2dd4bf,#0ea5e9)",
      "linear-gradient(135deg,#fde047,#84cc16)",
      "linear-gradient(135deg,#60a5fa,#a78bfa)",
      "linear-gradient(135deg,#f87171,#facc15)",
      "linear-gradient(135deg,#4ade80,#38bdf8)",
      "linear-gradient(135deg,#e879f9,#f43f5e)",
    ];
    const board = document.getElementById("board");
    const movesEl = document.getElementById("moves");
    let order = [], selected = null, moves = 0;
    const ORIGINAL = [...Array(16).keys()];

    function render(animate = true) {
      board.innerHTML = order.map((id, i) => `
        <div class="tile ${selected === i ? "sel" : ""}" data-pos="${i}" style="background:${GRADIENTS[id]};--d:${animate ? i * 0.03 : 0}s">${id + 1}</div>`).join("");
      if (selected !== null) {
        const el = board.children[selected];
        if (el) el.style.outline = "3px solid #fff";
      }
    }

    function shuffleArr(arr) {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    }

    board.addEventListener("click", e => {
      const tile = e.target.closest(".tile");
      if (!tile) return;
      const pos = +tile.dataset.pos;
      if (selected === null) {
        selected = pos;
      } else if (selected === pos) {
        selected = null;
      } else {
        [order[selected], order[pos]] = [order[pos], order[selected]];
        selected = null;
        moves++;
        movesEl.textContent = moves;
      }
      render(false);
      board.children[pos].classList.add("flip");
    });

    document.getElementById("shuffle").addEventListener("click", () => {
      order = shuffleArr(order); selected = null; render();
    });
    document.getElementById("reset").addEventListener("click", () => {
      order = [...ORIGINAL]; selected = null; moves = 0; movesEl.textContent = 0; render();
    });

    order = [...ORIGINAL];
    render();
  
