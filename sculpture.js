// Orthographic projection of a trefoil swept with circular cross sections.
(() => {
  const canvas = document.querySelector("#sculpture");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const tau = 2 * Math.PI;
  const rings = [];
  const point = (t) => [
    Math.sin(t) + 2 * Math.sin(2 * t),
    Math.cos(t) - 2 * Math.cos(2 * t),
    -Math.sin(3 * t),
  ];
  const unit = (v) => v.map((n) => n / Math.hypot(...v));
  const cross = ([x, y, z], [a, b, c]) => [
    y * c - z * b,
    z * a - x * c,
    x * b - y * a,
  ];
  for (let i = 0; i < 164; i++) {
    const t = (i * tau) / 164;
    const center = point(t);
    const tangent = unit(point(t + 0.001).map((n, j) => n - center[j]));
    const u = unit(cross(tangent, [0, 0, 1]));
    const v = cross(u, tangent);
    const path = [];
    for (let j = 0; j < 52; j++) {
      const a = (j * tau) / 52;
      path.push(
        center.map(
          (n, k) => n + 0.77 * (Math.sin(a) * u[k] + Math.cos(a) * v[k]),
        ),
      );
    }
    rings.push({ center, path });
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const stage = canvas.parentElement;
  let yaw = 0,
    pitch = 0,
    frame;
  function draw(xAngle = 0.25, yAngle = -0.34) {
    const s = canvas.width / 8.1;
    ctx.setTransform(s, 0, 0, -s, canvas.width * 0.5, canvas.height * 0.52);
    ctx.clearRect(-5, -5, 10, 10);
    const a = Math.sin(xAngle),
      b = Math.cos(xAngle),
      c = Math.sin(yAngle),
      d = Math.cos(yAngle);
    const project = ([x, y, z]) => [
      d * x + c * z,
      b * y - a * (d * z - c * x),
      a * y + b * (d * z - c * x),
    ];
    const order = rings
      .map((r) => ({ ...r, depth: project(r.center)[2] }))
      .sort((l, r) => l.depth - r.depth);
    for (const ring of order) {
      ctx.beginPath();
      for (const pt of ring.path) {
        const [x, y] = project(pt);
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = "#111211";
      ctx.fill();
      ctx.lineWidth = 0.016;
      const light = Math.max(0, Math.min(1, 0.52 + ring.depth * 0.25));
      ctx.strokeStyle = "hsl(47 98% " + (31 + light * 38) + "%)";
      ctx.stroke();
    }
  }
  function update() {
    const size = Math.round(
      Math.min(canvas.clientWidth * devicePixelRatio, 1400),
    );
    canvas.width = canvas.height = size;
    draw();
  }
  new ResizeObserver(update).observe(canvas);
  function turn(x, y) {
    if (reduced.matches) return;
    cancelAnimationFrame(frame);
    function tick() {
      yaw += (x - yaw) * 0.12;
      pitch += (y - pitch) * 0.12;
      draw(0.25 + pitch, -0.34 + yaw);
      if (Math.abs(x - yaw) + Math.abs(y - pitch) > 0.005)
        frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  stage.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const rect = stage.getBoundingClientRect();
    turn(
      ((e.clientX - rect.left) / rect.width - 0.5) * 0.8,
      ((e.clientY - rect.top) / rect.height - 0.5) * 0.55,
    );
  });
  stage.addEventListener("pointerleave", () => turn(0, 0));
})();
