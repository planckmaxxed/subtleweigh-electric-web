/**
 * Weighfeeder: a hopper feeding a short belt that rides on a weigh bridge. The
 * pointer's place along the belt is the feed rate asked for: the bed of
 * material on the belt deepens towards the discharge end and thins towards the
 * hopper, on a spring. At rest the load cell under the belt holds the bright
 * stroke; while the pointer asks, the bed takes it. The slider is the deepest
 * bed, in world units.
 *
 * The pattern: scrub. One spring, a hit test on the belt's top plane (which
 * never moves), and a rest that is the machine running at a middling rate.
 */
const {
  Cam, circ, clamp, facing, fit, hull, lerp, poly, prism, proj, ringAt, rings, rrect, unproj,
  spring, stepS, disposer, mk, pointer, put, register, solid,
} = HL;

const L = 150, W = 44;            // the skid
const BZ0 = 15, BZ1 = 23;         // the belt, underside and top
const X0 = 42, X1 = 138;          // the bed, from the hopper's skirt to the discharge end
const SK = 39, HT = 70;           // the skirt's top, the hopper's rim
const HMIN = 2, REST = 0.45;      // the thinnest bed, and the rate the machine idles at

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let deep = value, rate = null;

  // Fitted to the skid and the hopper's rim: the bed never rises past the skirt, so nothing else is extreme.
  const C = Cam(45, 0.5, 1.75);
  fit(C, [[0, 0, 0], [L, W, 0], [L, 0, 0], [0, W, 0], [2, 0, HT], [50, W, HT]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const box = (x0, y0, x1, y1, r, b, z0, z1) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b), el = solid(g);
    put(el, prism(P, front, ring, inner, z0, z1));
    return el;
  };

  // Back to front and bottom to top: skid, the two stands and the load cell between them, then the belt over all three.
  box(0, 0, L, W, 6, 1.6, 0, 3);
  box(14, 10, 26, 34, 2.5, 1, 3, BZ0);
  const cell = box(62, 8, 88, 36, 2.5, 1, 3, BZ0);
  box(124, 10, 136, 34, 2.5, 1, 3, BZ0);
  box(6, 6, 144, 38, 4, 1.2, BZ0, BZ1);
  // The belt's two drums, seen end-on in its near side.
  for (const cx of [15, 135]) {
    mk("path", { d: poly(circ(2.7, 14).map((q) => P(cx + q.u, 38, (BZ0 + BZ1) / 2 + q.v))), class: "nf lo" }, g);
  }

  // The hopper: a straight skirt on the belt, and over it a body wider at the rim than at the foot.
  box(12, 10, 40, 34, 3, 1, BZ1, SK);
  const foot = rrect(12, 10, 40, 34, 3, 8), top = rrect(2, 0, 50, 44, 6, 8), mouth = rrect(4.6, 2.6, 47.4, 41.4, 3.6, 8);
  put(solid(g), {
    sil: poly(hull(ringAt(P, foot, SK).concat(ringAt(P, top, HT)))),
    crease: poly(ringAt(P, mouth, HT)),
  });

  // The bed of material, nearest the viewer of everything that stands on the belt.
  const [bring, binner] = rings(X0, 12, X1, 32, 2, 0.9);
  const bed = solid(g);
  const idle = () => lerp(HMIN, deep, REST);
  const sp = spring(idle(), { eps: 0.02 });
  let drawn = NaN;

  function draw() {
    const h = Math.max(0.8, sp.x);
    if (h === drawn) return;
    drawn = h;
    put(bed, prism(P, front, bring, binner, BZ1, BZ1 + h));
  }

  const B = register(stage, (dt) => {
    const moving = stepS(sp, dt);
    draw();
    return moving;
  });
  bag.add(B.unregister);

  function retarget() {
    const asked = rate !== null;
    sp.t = asked ? lerp(HMIN, deep, rate) : idle();
    // One bright place: the load cell at rest, the bed while the pointer asks.
    cell.sil.classList.toggle("hi", !asked);
    bed.sil.classList.toggle("hi", asked);
    read.textContent = asked ? `rate ${Math.round(rate * 100)}` : "rest";
    B.wake();
  }

  bag.add(pointer(stage, {
    // The belt's top plane never moves, so the bed rising cannot shift the reading.
    move: (p) => { rate = clamp((unproj(C, p[0], p[1], BZ1)[0] - X0) / (X1 - X0), 0, 1); retarget(); },
    leave: () => { rate = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());
  retarget();

  return {
    set: (v) => { deep = v; retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "weighfeeder",
  means: "A hopper feeds a belt on a load cell: the pointer along the belt asks for a rate, and the bed deepens to meet it.",
  rules: [1, 3, 4, 5, 9],
  range: [6, 10, 14],
  tour: [[250, 190], [170, 150], [215, 172], null],
  mount,
});
