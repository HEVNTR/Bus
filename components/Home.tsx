import Bus from "./Bus";
import { useState } from "react";
import {
  ArrowRight,
  LayoutGrid,
  Hash,
  MapPin,
  LocateFixed,
  Headphones,
  Camera,
  Shuffle,
  Timer,
  BusFront,
  CalendarDays,
  Trophy,
  BookOpen,
} from "lucide-react";
import { Mode, names, rank } from "../utils/game";
import { core, routes, empty } from "../data/routes";
export type RecordScore = {
  score: number;
  mode: Mode;
  date: string;
  name: string;
};
const games = [
  ["pin", "Ghim càng gần, điểm càng cao", MapPin, "#ffd346"],
  ["locate", "Nhìn bản đồ, đoán địa danh", LocateFixed, "#7ee5d7"],
  ["quiz", "4 đáp án gần giống nhau", LayoutGrid, "#46df98"],
  ["guess", "3 gợi ý · 100 / 70 / 40 điểm", Hash, "#95c7ff"],
  ["listen", "Nghe loa trên xe", Headphones, "#ffcc5c"],
  ["image", "Nhận diện 8 địa danh", Camera, "#fcadcf"],
  ["transit", "Ghép 2–3 tuyến", Shuffle, "#bca6ff"],
  ["speed", "Đúng +3 giây · Sai −1 vé", Timer, "#ff9877"],
  ["cars", "Phân biệt các mẫu xe", BusFront, "#98e8ef"],
  ["daily", "Một tuyến chung mỗi ngày", CalendarDays, "#ffe574"],
] as const;
export default function Home({
  start,
  full,
  change,
  unlocked,
  scores,
  player,
  setPlayer,
}: {
  start: (m: Mode) => void;
  full: boolean;
  change: (v: boolean) => void;
  unlocked: string[];
  scores: RecordScore[];
  player: string;
  setPlayer: (n: string) => void;
}) {
  const [tab, setTab] = useState("play"),
    [q, search] = useState(""),
    [owned, only] = useState(false);
  const pool = full ? routes : core;
  return (
    <main className="wrap home">
      {tab === "play" && (
        <section className="hero">
          <div className="sign">
            <h1>
              THÁNH
              <br />
              <em>BẮT BUS</em>
            </h1>
            <div className="city">
              <MapPin size={20} fill="#ffca28" /> TP.HCM
            </div>
          </div>
        </section>
      )}
      <div className="tabs">
        {[
          ["play", "Chơi", BusFront],
          ["book", "Sổ tuyến", BookOpen],
          ["top", "Xếp hạng", Trophy],
        ].map(([id, t, Icon]) => (
          <button
            key={String(id)}
            aria-pressed={tab === id}
            onClick={() => setTab(String(id))}
          >
            <Icon size={18} />
            {String(t)}
          </button>
        ))}
      </div>
      {tab === "play" ? (
        <>
          <div className="switcher">
            <span>Kho câu hỏi</span>
            <button aria-pressed={!full} onClick={() => change(false)}>
              134 tuyến
            </button>
            <button aria-pressed={full} onClick={() => change(true)}>
              Tất cả · {routes.length}
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {games.map(([id, sub, Icon, color]) => (
              <button
                style={{ background: color }}
                className="mode"
                key={id}
                onClick={() => start(id)}
              >
                <span className="symbol">
                  <Icon size={29} />
                </span>
                <span className="text-left">
                  <strong>{names[id]}</strong>
                  <small>{sub}</small>
                </span>
                <ArrowRight className="ml-auto shrink-0" />
              </button>
            ))}
          </div>
          <div className="fleet">
            {[0, 1, 2, 3].map((x) => (
              <Bus key={x} type={x} />
            ))}
          </div>
          <p className="footer">
            {pool.length} tuyến · 3 vé mỗi lượt · 3 trợ giúp
          </p>
          <p className="note">
            Tư liệu nhiều thời kỳ · Mỗi trò dùng các tuyến phù hợp.
          </p>
        </>
      ) : tab === "book" ? (
        <>
          <h2>
            Sổ tuyến · {unlocked.length}/{routes.length}
          </h2>
          <p className="note">
            Đoán đúng để sưu tầm thẻ. Mẫu xe và tên tuyến có thể thuộc các thời
            kỳ khác nhau.
          </p>
          <div className="tabs">
            <input
              aria-label="Tìm tuyến"
              placeholder="Số, tên, dòng xe…"
              value={q}
              onChange={(e) => search(e.target.value)}
            />
            <button aria-pressed={owned} onClick={() => only(!owned)}>
              Đã mở
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {routes
              .filter(
                (r) =>
                  (!owned || unlocked.includes(r.number)) &&
                  [r.number, r.name, ...r.cars]
                    .join(" ")
                    .toLowerCase()
                    .includes(q.toLowerCase()),
              )
              .map((r) => (
                <details key={r.number} className="entry">
                  <summary>
                    <b>{r.number}</b> {r.name}{" "}
                    {unlocked.includes(r.number) ? "⭐" : "🔒"}
                  </summary>
                  {unlocked.includes(r.number) ? (
                    <>
                      <p>{r.funFact}</p>
                      <p>
                        {r.fuel && r.fuel + " · "}
                        {r.cars.join(" / ") || "Chưa có dòng xe trong bảng."}
                      </p>
                      {r.number === "D4" && (
                        <a
                          className="underline"
                          href="https://vinfastauto.com/vn_vi/xe-buyt-dien-vinbus-tp-ho-chi-minh"
                          target="_blank"
                          rel="noreferrer"
                        >
                          29 km · Đại học Nguyễn Tất Thành (VinFast, 2022)
                        </a>
                      )}
                      <p>
                        PDF trang {r.page} · {r.archive.join(" / ")}
                      </p>
                    </>
                  ) : (
                    <p>Đoán đúng để xem hồ sơ xe và giai thoại.</p>
                  )}
                </details>
              ))}
          </div>
          <p className="note mt-5">
            Các dòng chỉ có mã, chưa có tên tuyến trong PDF ({empty.length})
          </p>
          <p>{empty.map((r) => r.number).join(" · ")}</p>
        </>
      ) : (
        <>
          <h2>Thổ địa trên máy này</h2>
          <label className="tabs">
            Tên người chơi
            <input
              maxLength={18}
              value={player}
              onChange={(e) => setPlayer(e.target.value)}
              placeholder="Khách"
            />
          </label>
          {scores.length === 0 && (
            <p className="note">Hoàn thành một lượt để ghi tên lên bảng.</p>
          )}
          {scores.map((s, i) => (
            <div className="entry flex items-center gap-3 mb-3" key={i}>
              <b>#{i + 1}</b>
              <span>
                {s.name} · {rank(s.score)}
                <br />
                <small>
                  {names[s.mode]} · {s.date}
                </small>
              </span>
              <strong className="ml-auto">{s.score} đ</strong>
            </div>
          ))}
          <div className="note">
            {[0, 200, 600, 1200, 2000].map((n) => (
              <p key={n}>
                {n} điểm · {rank(n)}
              </p>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
