/**
 * Distribution: a low-voltage lineup. A tall incomer stands at one end of a
 * busbar chamber, a bar lies along the chamber's top, and three feeder
 * cubicles of different heights stand in front of it. The cubicle under the
 * pointer draws out towards the viewer, as a withdrawable unit does, and the
 * others go back in turn. Each cubicle's number is a row of dots on its top.
 * At rest the incomer holds the bright stroke; a chosen feeder takes it. The
 * slider is how far a cubicle draws out, in world units.
 *
 * The pattern: one of many. Tweens, a stagger by distance, identity carried by
 * dots, and a hit test on the cubicles' rest centres, so a cubicle drawing out
 * from under the pointer cannot flip the choice.
 */
const {
  Cam, facing, fit, prism, proj, rings, seg, tdone, tset, tval, tween,
  disposer, mk, place, pointer, put, register, solid,
} = HL;

const L = 150, D = 70;                  // the plinth
const CH = 40;                          // the busbar chamber's height
const Y0 = 24, Y1 = 52;                 // a cubicle's depth at rest
const FEED = [[46, 74, 34], [80, 108, 26], [114, 142, 18]];  // each cubicle: x0, x1, height
const STEP = 45, REACH = 46;            // the stagger, and how near the pointer must come, in viewBox units

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let out = value, act = -1;

  // Fitted to the plinth and the incomer's top; the plinth is deep enough for a cubicle drawn out at the slider's far end.
  const C = Cam(45, 0.5, 1.7);
  fit(C, [[0, 0, 0], [L, D, 0], [L, 0, 0], [0, D, 0], [6, 8, 51], [40, 40, 51]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const box = (x0, y0, x1, y1, r, b, z0, z1) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b), el = solid(g);
    put(el, prism(P, front, ring, inner, z0, z1));
    return el;
  };

  // Back to front: plinth, incomer, the chamber and the bar along its top, then the cubicles from the far one to the near one.
  box(0, 0, L, D, 6, 1.6, 0, 3);
  const incomer = box(6, 8, 40, 40, 3, 1.2, 3, 51);
  box(40, 8, 144, 22, 3, 1.2, 3, CH);
  box(46, 12.5, 140, 17.5, 2, 0.7, CH, CH + 2.4);

  const cubs = FEED.map(([x0, x1, h], i) => {
    const el = solid(g), pull = mk("path", { class: "nf lo" }, el.g), dots = [];
    for (let k = 0; k <= i; k++) dots.push(mk("circle", { r: 1.05, class: "dot m" }, el.g));
    // The rest centre, half way up the cubicle: what the pointer is tested against.
    return { x0, x1, h, el, pull, dots, at: P((x0 + x1) / 2, (Y0 + Y1) / 2, 3 + h / 2), s: tween(0), drawn: NaN };
  });

  function draw(c, s) {
    if (s === c.drawn) return;
    c.drawn = s;
    const [ring, inner] = rings(c.x0, Y0 + s, c.x1, Y1 + s, 3, 1.1), top = 3 + c.h, mid = (c.x0 + c.x1) / 2;
    put(c.el, prism(P, front, ring, inner, 3, top));
    // A pull handle on the door, and the cubicle's number in dots along its top.
    c.pull.setAttribute("d", seg(P(mid - 6, Y1 + s, top - 7), P(mid + 6, Y1 + s, top - 7)));
    c.dots.forEach((el, k) => place(el, P(mid + (k - (c.dots.length - 1) / 2) * 4.5, (Y0 + Y1) / 2 + s, top)));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const c of cubs) { draw(c, tval(c.s, now)); if (!tdone(c.s, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  /** The cubicle whose rest centre is nearest the point, or -1 when none is near. */
  function hit([x, y]) {
    let best = -1, d = REACH;
    cubs.forEach((c, i) => { const q = Math.hypot(x - c.at[0], y - c.at[1]); if (q < d) { d = q; best = i; } });
    return best;
  }

  /** Draws cubicle a out (-1 puts them all back). The stagger spreads from the one chosen, or the one let go. */
  function choose(a, force) {
    if (a === act && !force) return;
    const now = performance.now(), from = a >= 0 ? a : Math.max(act, 0);
    act = a;
    cubs.forEach((c, i) => {
      tset(c.s, i === a ? out : 0, now, Math.abs(i - from) * STEP);
      c.el.sil.classList.toggle("hi", i === a);
      c.dots.forEach((el) => el.classList.toggle("m", i !== a));
    });
    // One bright place: the incomer at rest, the chosen feeder otherwise.
    incomer.sil.classList.toggle("hi", a < 0);
    read.textContent = a < 0 ? "rest" : `feeder ${a + 1}`;
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => choose(hit(p), false), leave: () => choose(-1, false) }));
  bag.add(() => svg.replaceChildren());
  choose(-1, true);

  return {
    set: (v) => { out = v; choose(act, true); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "distribution",
  means: "An incomer, a busbar and three feeders: the feeder under the pointer draws out, and the others go back in turn.",
  rules: [1, 2, 4, 5, 10],
  range: [6, 10, 14],
  tour: [[160, 190], [215, 205], [265, 222], null],
  mount,
});
