import { core, routes, type Route } from "../data/routes";
import { vehicles } from "../data/vehicles";
import { scenes } from "../data/scenes";
import { puzzles, detours, lines, type Puzzle } from "../data/transit";
export const names = {
  pin: "Ghim điểm Sài Gòn",
  locate: "Ghim này ở đâu?",
  quiz: "Trắc nghiệm nhanh",
  guess: "Thổ địa đoán số",
  listen: "Nghe loa đoán tuyến",
  image: "Nhìn cảnh đoán xe",
  transit: "Nối chuyến",
  speed: "Sinh tồn 60 giây",
  cars: "Sành dòng xe",
  daily: "Tuyến hôm nay",
};
export type Mode = keyof typeof names;
export function shuffle<T>(input: T[]) {
  const items = [...input];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
const pick = <T>(a: T[]) => a[Math.floor(Math.random() * a.length)];
export function day() {
  return new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);
}
export function normalize(s: string) {
  return s
    .trim()
    .toUpperCase()
    .replace(/^0+(?=\d)/, "");
}
export function rank(score: number) {
  return score >= 2000
    ? "Tài xế huyền thoại"
    : score >= 1200
      ? "Trùm cuối Bến Thành"
      : score >= 600
        ? "Thánh bắt bus"
        : score >= 200
          ? "Tân sinh viên"
          : "Khách vãng lai";
}
type Vehicle = (typeof vehicles)[number];
export type Card = {
  route?: Route;
  vehicle?: Vehicle;
  puzzle?: Puzzle;
  scene?: (typeof scenes)[number];
  car?: boolean;
};
export function deck(mode: Mode, full: boolean, date = day()): Card[] {
  const pool = full ? routes : core;
  if (mode === "daily")
    return [
      {
        route:
          core[(Math.floor(Date.parse(date) / 86400000) * 53) % core.length],
      },
    ];
  if (mode === "transit") return shuffle(puzzles).map((puzzle) => ({ puzzle }));
  if (mode === "image")
    return shuffle(
      scenes.flatMap((scene) =>
        pool
          .filter((r) => scene.ids.includes(r.number))
          .map((route) => ({ route, scene })),
      ),
    );
  if (mode === "cars")
    return shuffle([
      ...pool.filter((r) => r.model).map((route) => ({ route, car: true })),
      ...vehicles.map((vehicle) => ({ vehicle })),
    ]);
  const list: Card[] = shuffle(pool).map((route) => ({ route }));
  return list;
}
function near(r: Route, pool: Route[]) {
  const words = r.name
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 2);
  function score(a: Route) {
    return (
      a.stops.filter((s) => r.stops.includes(s)).length * 5 +
      words.filter((w) => a.name.toLowerCase().includes(w)).length +
      (a.model === r.model ? 2 : 0)
    );
  }
  return shuffle(pool.filter((a) => a !== r))
    .sort((a, b) => score(b) - score(a))
    .slice(0, 9);
}
function wrongTrips(p: Puzzle) {
  const ids = Object.keys(lines).filter((x) => x !== p.closed);
  const wrong = new Set<string>();
  for (const way of p.ways) {
    const codes = way.split(" → ");
    codes.forEach((_, i) => {
      for (const id of ids) {
        if (codes.includes(id)) continue;
        const alt = codes.slice();
        alt[i] = id;
        const path = alt.join(" → ");
        if (!p.ways.includes(path)) wrong.add(path);
      }
    });
  }
  return shuffle([...wrong]).slice(0, 3);
}
export function question(
  card: Card,
  mode: Mode,
  full: boolean,
  roll = Math.random(),
) {
  const pool = full ? routes : core;
  let { route: r, vehicle: v, scene, puzzle: p, car } = card;
  let event =
    mode === "daily" || mode === "speed"
      ? "normal"
      : roll < 0.065
        ? "traffic"
        : roll < 0.13
          ? "fast"
          : roll < 0.2
            ? mode === "transit"
              ? "flood"
              : "double"
            : "normal";
  if (event === "flood") {
    p = pick(detours);
    r = undefined;
    v = undefined;
  }
  const zone =
    event === "traffic"
      ? pick(["Hàng Xanh", "Lăng Cha Cả"])
      : pick(["Nguyễn Hữu Cảnh", "Tô Ngọc Vân"]);
  let prompt = "",
    correct = "",
    wrong: string[] = [],
    fact = "",
    map = "",
    answer = "";
  if (p) {
    prompt = p.from + " → " + p.to;
    correct = pick(p.ways);
    wrong = wrongTrips(p);
    const codes = correct.split(" → ");
    const transfer = codes
      .slice(1)
      .map((id, i) => lines[id].find((s) => lines[codes[i]].includes(s))!);
    fact =
      "Chuyển tại " +
      transfer.join(" rồi ") +
      ". " +
      codes.map((id) => id + " · " + lines[id].join(" – ")).join(" / ");
    map =
      "Trạm đổi xe đầu tiên là " +
      transfer[0] +
      ". Bắt đầu bằng tuyến " +
      codes[0] +
      ".";
    answer = correct;
  } else if (v) {
    prompt = v.q;
    correct = v.answers[0];
    wrong = v.answers.slice(1);
    fact = v.fact;
    map =
      "Đáp án bắt đầu bằng " +
      correct.slice(0, 2) +
      ", dài " +
      correct.length +
      " ký tự.";
    answer = correct;
  } else if (r) {
    prompt = r.label;
    correct = r.number;
    answer = "Tuyến " + r.number + " · " + r.name;
    fact = r.funFact;
    map =
      r.label +
      " · " +
      (r.model || "Trang " + r.page) +
      " · Mã bắt đầu bằng " +
      r.number[0];
    if (car) {
      prompt =
        "Bảng ghi mẫu xe nào cho tuyến " + r.number + " · " + r.name + "?";
      correct = r.model;
      const norm = (s: string) => s.replace(/[^a-z0-9]/gi, "").toLowerCase();
      const seen = r.cars.map(norm).join("|");
      const candidates = [
        "Kim Long B30EV",
        "VinFast EB6",
        "Samco City H.68",
        "Foton AUV",
        "Hyundai Chorus",
        "Daewoo BS090D8",
        "Mercedes Benz B80",
        "Iveco Mekong Star",
        "Transinco Bahai",
        "Ford Transit",
        "Renault Goélette",
        "Samco City I.51",
        "Kim Long B55D",
        "VinFast GB10",
        "Daewoo Lestar",
      ];
      wrong = shuffle(
        candidates.filter(
          (x) =>
            !seen.includes(norm(x)) && !seen.includes(norm(x.split(" ")[0])),
        ),
      ).slice(0, 3);
      answer = correct;
      fact = "Trang " + r.page + " · " + r.name + ". " + r.funFact;
      map = "Hãng hoặc tên xe bắt đầu bằng " + correct.slice(0, 3) + ".";
    } else {
      const possible = scene
        ? pool.filter(
            (a) =>
              !a.name.toLowerCase().includes(scene.place.toLowerCase()) &&
              !scene.ids.includes(a.number),
          )
        : pool;
      const close = near(r, possible);
      wrong = shuffle(close.slice(0, 5))
        .slice(0, 3)
        .map((x) => x.number);
      if (scene) {
        const other = r.stops.filter((s) => !s.includes(scene!.place));
        prompt =
          "Tuyến nào qua nơi trong tranh và " +
          (other[0] || r.stops.at(-1)) +
          "?";
        fact = "Trong tranh là " + scene.place + ". " + fact;
        map = "Địa danh là " + scene.place + ". " + r.hints[0];
      }
    }
  }
  const time =
    event === "traffic"
      ? 24
      : event === "fast"
        ? 30
        : event === "flood"
          ? 25
          : 0;
  const rate = event === "traffic" ? 1.5 : event === "fast" ? 2 : 1;
  return {
    route: r,
    vehicle: v,
    scene,
    puzzle: p,
    car,
    correct,
    options: shuffle([correct, ...wrong]),
    hidden: shuffle(wrong).slice(0, 2),
    event,
    zone,
    time,
    rate,
    prompt,
    fact,
    map,
    answer,
  };
}
export type Turn = ReturnType<typeof question>;
