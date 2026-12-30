import { core, routes, empty } from "./data/routes";
import { lines, puzzles, detours } from "./data/transit";
import { question, deck, names, type Mode } from "./utils/game";
import { existsSync } from "node:fs";
import assert from "node:assert/strict";
console.log(
  core.length,
  routes.length,
  empty.length,
  puzzles.length,
  detours.length,
);
assert.equal(core.length, 134);
assert.equal(new Set(routes.map((r) => r.number)).size, 183);
assert.equal(new Set(routes.map((r) => r.label)).size, 183);
for (const r of routes) {
  assert(existsSync("public/voices/" + r.number.replace("/", "_") + ".mp3"));
  assert.equal(
    routes.filter((a) => a.hints[0] === r.hints[0]).length,
    1,
    r.number,
  );
}
for (const full of [true, false])
  for (const mode of Object.keys(names) as Mode[]) {
    if (mode === "pin" || mode === "locate") continue;
    const list = deck(mode, full);
    console.log(mode, list.length);
    for (const card of list) {
      const t = question(card, mode, full, 0.8);
      assert.equal(new Set(t.options).size, 4, JSON.stringify(t));
      assert(t.options.includes(t.correct));
      assert(!t.hidden.includes(t.correct));
      if (t.puzzle)
        assert.equal(
          t.options.filter((o) => t.puzzle!.ways.includes(o)).length,
          1,
        );
    }
  }
for (const p of [...puzzles, ...detours])
  for (const way of p.ways) {
    let stops = [p.from];
    for (const id of way.split(" → ")) {
      assert(id !== p.closed);
      assert(stops.some((x) => lines[id].includes(x)));
      stops = lines[id];
    }
    assert(stops.includes(p.to));
  }

import { places, xy, meters, coord, pinScore } from "./data/places";
for (const p of places) {
  const { x, y } = xy(p);
  assert(x >= 0 && y >= 0 && x < 600 && y < 600);
  assert.equal(meters(p, coord(x, y)), 0);
}
assert.equal(pinScore(250), 500);
assert.equal(pinScore(6000), 0);
for (let d = 1; d < 7000; d++) assert(pinScore(d) <= pinScore(d - 1));
