// Mô hình trò chơi. Các điểm được gộp theo tên, không phải chỉ dẫn đi thực tế.
export const lines: Record<string, string[]> = {
  "11": ["Bến Thành", "Chợ An Đông", "Đầm Sen"],
  "38": ["Tân Quy", "Bến Thành", "Đầm Sen"],
  "152": ["Trung Sơn", "Bến Thành", "Tân Sơn Nhất"],
  "119": ["Tân Sơn Nhất", "Miền Tây"],
  "10": ["ĐHQG", "Miền Tây"],
  "19": ["Bến Thành", "Linh Trung", "ĐHQG"],
  "08": ["Quận 8", "ĐHQG"],
  "15": ["Phú Định", "Đầm Sen"],
  "34": ["Bến Thành", "Quận 8"],
  "32": ["Miền Tây", "Ngã Tư Ga"],
  "59": ["Quận 8", "Ngã Tư Ga"],
  "50": ["Bách Khoa", "ĐHQG"],
  "04": ["Bến Thành", "Cộng Hòa", "An Sương"],
  "74": ["Củ Chi", "An Sương"],
  "94": ["Chợ Lớn", "Củ Chi"],
  "66": ["Chợ Lớn", "An Sương"],
  "01": ["Ba Son", "Chợ Lớn"],
  "103": ["Chợ Lớn", "Tân Sơn Nhất", "Ngã Tư Ga"],
  "20": ["Bến Thành", "Nhà Bè"],
};
export type Puzzle = {
  from: string;
  to: string;
  ways: string[];
  closed: string;
};
export function journeys(closed = "") {
  const all = Object.keys(lines).filter((x) => x !== closed),
    nodes = [...new Set(Object.values(lines).flat())];
  const out: Puzzle[] = [];
  for (const from of nodes) {
    const visited = new Map<string, string[][]>([[from, [[]]]]);
    for (let depth = 1; depth <= 3; depth++) {
      for (const [stop, paths] of [...visited]) {
        if (paths[0].length !== depth - 1) continue;
        for (const id of all.filter((x) => lines[x].includes(stop)))
          for (const to of lines[id]) {
            const known = visited.get(to) || [];
            if (known.length && known[0].length < depth) continue;
            for (const path of paths) {
              const next = [...path, id];
              if (!known.some((p) => p.join() === next.join()))
                known.push(next);
            }
            visited.set(to, known);
          }
      }
    }
    for (const [to, paths] of visited)
      if (paths[0].length >= 2)
        out.push({ from, to, ways: paths.map((p) => p.join(" → ")), closed });
  }
  return out;
}
export const puzzles = journeys();
export const detours = ["11", "152", "19", "103"].flatMap((id) =>
  journeys(id).filter((p) =>
    puzzles.some(
      (q) =>
        q.from === p.from &&
        q.to === p.to &&
        q.ways.some((w) => w.split(" → ").includes(id)),
    ),
  ),
);
