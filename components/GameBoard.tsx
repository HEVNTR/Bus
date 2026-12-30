"use client";
import { useEffect, useState, useRef } from "react";
import {
  Ticket,
  UserRound,
  ArrowLeft,
  ArrowRight,
  Map as MapIcon,
} from "lucide-react";
import Header from "./Header";
import MapGame from "./MapGame";
import Home, { type RecordScore } from "./Home";
import QuizMode from "./QuizMode";
import GuessNumberMode from "./GuessNumberMode";
import GameOverModal, { type Result } from "./GameOverModal";
import EventBanner from "./EventBanner";
import Scene from "./Scene";
import Announcement from "./Announcement";
import {
  deck,
  normalize,
  question,
  names,
  day,
  type Mode,
  type Turn,
  type Card,
} from "../utils/game";
import { lines } from "../data/transit";
import { sound } from "../utils/sound";
const initial = {
  score: 0,
  streak: 0,
  lives: 3,
  count: 0,
  correct: 0,
  asked: false,
  skipped: false,
  mapped: false,
};
function read<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") ?? fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, v: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {}
}
export default function GameBoard() {
  const [atlas, setAtlas] = useState(false);
  const [mode, setMode] = useState<Mode>("quiz"),
    [full, change] = useState(false),
    [cards, setCards] = useState<Card[]>([]),
    [index, setIndex] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null),
    [stats, setStats] = useState(initial),
    [value, select] = useState(""),
    [level, setLevel] = useState(0),
    [assist, ask] = useState(false),
    [mapped, map] = useState(false);
  const [feedback, say] = useState(""),
    [result, finish] = useState<Result | null>(null),
    [seconds, tick] = useState(0);
  const [best, setBest] = useState(0),
    [audio, setAudio] = useState(true),
    [popup, show] = useState("");
  const [scores, setScores] = useState<RecordScore[]>([]),
    [unlocked, collect] = useState<string[]>([]),
    [player, setPlayer] = useState(""),
    [date, setDate] = useState(""),
    [grid, mark] = useState("");
  const lock = useRef(false),
    deadline = useRef(0),
    ended = useRef(false);
  const speed = mode === "speed",
    daily = mode === "daily",
    input = daily || mode === "guess";
  useEffect(() => {
    setBest(read("bus-best", 0));
    setAudio(read<number>("bus-mute", 0) !== 1);
    setScores(read("top2", []));
    collect(read("album2", []));
    setPlayer(read("name2", ""));
    change(read("all2", false));
  }, []);
  function toggle() {
    setAudio(!audio);
    sound("ticket", !audio);
    write("bus-mute", audio ? 1 : 0);
  }
  function load(list: Card[], i: number, m: Mode) {
    const q = question(list[i], m, full);
    if (m !== "speed")
      deadline.current = q.time ? Date.now() + (q.time * 1000) / q.rate : 0;
    tick(
      m === "speed"
        ? Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000))
        : q.time,
    );
    setIndex(i);
    setTurn(q);
    setLevel(0);
    select("");
    say("");
    ask(false);
    map(false);
    lock.current = false;
  }
  function start(m: Mode) {
    if (m === "pin" || m === "locate") {
      setMode(m);
      setDate(day());
      setTurn(null);
      finish(null);
      setAtlas(true);
      ended.current = false;
      sound("ticket", audio);
      return;
    }
    setAtlas(false);
    const today = day(),
      list = deck(m, full, today);
    const saved = read<Result | null>("daily2", null);
    if (m === "daily" && saved?.date === today) {
      finish(saved);
      return;
    }
    const progress =
      m === "daily"
        ? read("steps-" + today, { grid: "", level: 0 })
        : { grid: "", level: 0 };
    ended.current = false;
    setDate(today);
    mark(progress.grid);
    sound("ticket", audio);
    setCards(list);
    setMode(m);
    setStats({ ...initial, lives: 3 - Array.from(progress.grid).length });
    finish(null);
    deadline.current = Date.now() + 60000;
    load(list, 0, m);
    setLevel(progress.level);
  }
  function home() {
    setAtlas(false);
    setTurn(null);
    finish(null);
    show("");
  }
  function end(s: typeof initial, reason: string, g = grid) {
    if (ended.current) return;
    ended.current = true;
    const r = {
      score: s.score,
      count: s.count,
      correct: s.correct,
      mode,
      reason,
      date,
      grid: g,
      solution: daily ? turn?.answer || "" : "",
    };
    if (daily) write("daily2", r);
    const top = [
      ...scores,
      { score: s.score, mode, date, name: player.trim() || "Khách" },
    ]
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);
    setScores(top);
    write("top2", top);
    finish(r);
    show("");
  }
  function next() {
    if (!stats.lives || index + 1 >= cards.length)
      return end(stats, stats.lives ? "Đã về bến!" : "Hết vé rồi!");
    load(cards, index + 1, mode);
  }
  const points =
    (100 - level * 30) *
    (turn && ["fast", "double"].includes(turn.event) ? 2 : 1);
  function submit(timeout = false, choice = value) {
    if (!turn || lock.current || result) return;
    const late =
      timeout || (!!deadline.current && Date.now() >= deadline.current);
    if (late && speed) return end(stats, "Hết 60 giây và thời gian thưởng!");
    if (!late && !choice.trim()) return;
    lock.current = true;
    show("");
    const right = !late && normalize(choice) === normalize(turn.correct);
    const score = stats.score + (right ? points : 0);
    const s = {
      ...stats,
      score,
      streak: right ? stats.streak + 1 : 0,
      lives: stats.lives - (right ? 0 : 1),
      count: stats.count + (right && turn.route && !turn.car ? 1 : 0),
      correct: stats.correct + Number(right),
    };
    setStats(s);
    if (score > best) {
      setBest(score);
      write("bus-best", score);
    }
    if (right && turn.route && !unlocked.includes(turn.route.number)) {
      const list = [...unlocked, turn.route.number];
      collect(list);
      write("album2", list);
    }
    sound(right ? "right" : "horn", audio);
    if (daily) {
      const g = grid + (right ? "🟩" : "🟥");
      if (right || !s.lives)
        return end(
          s,
          right ? "Bắt đúng chuyến hôm nay!" : "Hết lượt hôm nay",
          g + "⬜".repeat(3 - Array.from(g).length),
        );
      const l = Math.min(2, level + 1);
      setLevel(l);
      mark(g);
      write("steps-" + date, { grid: g, level: l });
      select("");
      lock.current = false;
      return;
    }
    if (speed && right) deadline.current += 3000;
    say(
      right
        ? "Chính xác! +" + points + " điểm" + (speed ? " · +3s" : "")
        : late
          ? "Hết giờ! −1 vé"
          : "Trật tuyến! −1 vé",
    );
  }
  useEffect(() => {
    if (!turn || result) return;
    if (feedback && speed) {
      const id = setTimeout(next, 650);
      return () => clearTimeout(id);
    }
    if (feedback || !deadline.current) return;
    const update = () => {
      const s = Math.max(
        0,
        Math.ceil(((deadline.current - Date.now()) * turn.rate) / 1000),
      );
      tick(s);
      if (!s) submit(true);
    };
    const timer = setInterval(update, 100);
    return () => clearInterval(timer);
  });
  function skip() {
    if (!turn || lock.current || stats.skipped) return;
    if (deadline.current && Date.now() >= deadline.current) return submit(true);
    const s = { ...stats, skipped: true };
    setStats(s);
    if (index + 1 === cards.length) return end(s, "Đã về bến!");
    load(cards, index + 1, mode);
  }
  const last = !stats.lives || index + 1 === cards.length;
  return (
    <>
      <Header
        best={best}
        audio={audio}
        toggle={toggle}
        help={() => show("help")}
        stats={turn && !result ? stats : null}
        home={() => ((turn || atlas) && !result ? show("exit") : home())}
      />
      {result ? (
        <main className="panel">
          <GameOverModal
            result={result}
            replay={() => start(mode)}
            home={home}
          />
        </main>
      ) : atlas ? (
        <MapGame
          reverse={mode === "locate"}
          audio={audio}
          exit={() => show("exit")}
          done={(score, hits) => {
            if (score > best) {
              setBest(score);
              write("bus-best", score);
            }
            end(
              { ...initial, score, correct: hits },
              mode === "pin"
                ? "Trong bán kính 1 km · " + hits + "/5"
                : "Đoán đúng " + hits + "/5 địa danh",
            );
          }}
        />
      ) : !turn ? (
        <Home
          start={start}
          full={full}
          change={(v) => {
            change(v);
            write("all2", v);
          }}
          unlocked={unlocked}
          scores={scores}
          player={player}
          setPlayer={(v) => {
            setPlayer(v);
            write("name2", v);
          }}
        />
      ) : (
        <main className="game">
          <div className="flex items-center justify-between mb-3">
            <button
              className="flex gap-1 items-center"
              onClick={() => show("exit")}
            >
              <ArrowLeft size={18} /> Về bến
            </button>
            <span>
              {daily
                ? date
                : speed
                  ? "⏱ " + seconds + "s · " + stats.correct + " đúng"
                  : "Câu " + (index + 1) + "/" + cards.length}
            </span>
            <b>+{points} điểm</b>
          </div>
          {!feedback && <EventBanner turn={turn} seconds={seconds} />}
          <section className="led">
            <div className="ticker">
              <span>
                ●{" "}
                {(turn.puzzle
                  ? "Nối chuyến"
                  : turn.vehicle
                    ? "Đố vui dòng xe"
                    : names[mode]
                ).toUpperCase()}{" "}
                ●
              </span>
            </div>
            {turn.scene && <Scene kind={turn.scene.kind} />}
            {input ? (
              <>
                {daily && <div>{grid || "3 lần đoán · Sai mở thêm gợi ý"}</div>}
                {turn.route?.hints.slice(0, level + 1).map((h, i) => (
                  <p key={i}>
                    <b>0{i + 1}</b> {h}
                  </p>
                ))}
              </>
            ) : mode === "listen" && turn.route && !feedback ? (
              <Announcement key={index} route={turn.route} audio={audio} />
            ) : (
              <h2>{turn.prompt}</h2>
            )}
            {turn.puzzle && (
              <div className="mt-2">
                Chọn chuỗi tuyến ít lần đổi xe nhất trên sơ đồ giả lập.
              </div>
            )}
          </section>
          {feedback ? (
            <section className="feedback" aria-live="polite">
              <h2
                style={{
                  color: feedback.startsWith("Chính") ? "#007455" : "#b12c15",
                }}
              >
                {feedback}
              </h2>
              <strong>{turn.answer}</strong>
              {!speed && (
                <>
                  <p className="my-3">{turn.fact}</p>
                  {turn.vehicle && (
                    <a
                      className="underline"
                      href={turn.vehicle.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Xem nguồn
                    </a>
                  )}
                  <button className="primary mt-5" onClick={next}>
                    {last ? "Xem kết quả" : "Câu tiếp theo"}
                    <ArrowRight />
                  </button>
                </>
              )}
            </section>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              {turn.puzzle && (
                <details className="entry mb-4">
                  <summary>Xem mạng tuyến giả lập</summary>
                  {Object.entries(lines)
                    .filter(([id]) => id !== turn.puzzle?.closed)
                    .map(([id, stops]) => (
                      <p key={id}>
                        <b>{id}</b> {stops.join(" – ")}
                      </p>
                    ))}
                </details>
              )}
              {mapped && (
                <div className="mapHint">
                  {turn.route && !turn.car && turn.route.stops.length > 1 ? (
                    <>
                      <ol>
                        {turn.route.stops.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ol>
                      <p>
                        {turn.route.tag || turn.route.model} · Mã bắt đầu bằng{" "}
                        {turn.correct[0]}
                      </p>
                    </>
                  ) : (
                    turn.map
                  )}
                </div>
              )}
              {input ? (
                <GuessNumberMode
                  value={value}
                  select={select}
                  level={level}
                  more={() => {
                    setLevel(level + 1);
                    if (daily)
                      write("steps-" + date, { grid, level: level + 1 });
                  }}
                  prefix={assist ? turn.correct[0] : ""}
                />
              ) : (
                <QuizMode
                  options={turn.options}
                  value={value}
                  select={speed ? (o) => submit(false, o) : select}
                  hidden={assist ? turn.hidden : []}
                  vehicle={!!(turn.vehicle || turn.car || turn.puzzle)}
                />
              )}
              {speed ? (
                <p className="note mt-3">Chạm để trả lời ngay · Đúng +3 giây</p>
              ) : (
                <button className="primary mt-4" disabled={!value.trim()}>
                  <Ticket /> Bấm vé
                </button>
              )}
              {!daily && (
                <div className="grid grid-cols-3 gap-2">
                  <button
                    className="secondary"
                    type="button"
                    disabled={stats.asked}
                    onClick={() => {
                      ask(true);
                      setStats({ ...stats, asked: true });
                      if (turn.hidden.includes(value)) select("");
                      sound("ticket", audio);
                    }}
                  >
                    <UserRound />
                    Hỏi bác tài
                  </button>
                  <button
                    type="button"
                    className="secondary"
                    disabled={stats.mapped}
                    onClick={() => {
                      map(true);
                      setStats({ ...stats, mapped: true });
                    }}
                  >
                    <MapIcon />
                    Bản đồ
                  </button>
                  <button
                    type="button"
                    className="secondary"
                    disabled={stats.skipped}
                    onClick={skip}
                  >
                    <Ticket />
                    Vé tháng
                  </button>
                </div>
              )}
            </form>
          )}
        </main>
      )}
      {popup && (
        <dialog
          ref={(el) => {
            if (el && !el.open) el.showModal();
          }}
          onCancel={() => show("")}
          className="panel"
        >
          {popup === "exit" ? (
            <>
              <h2>Về bến chính?</h2>
              <p>
                {daily
                  ? "Lượt đoán hôm nay được giữ trên máy."
                  : "Lượt này sẽ kết thúc và không ghi vào bảng xếp hạng."}
              </p>
              <button className="secondary" onClick={home}>
                Kết thúc lượt
              </button>
            </>
          ) : (
            <>
              <h2>Cách chơi</h2>
              <p className="text-sm mt-2">
                Hai trò bản đồ có 5 lượt. Chạm để đặt ghim hoặc chọn tên ứng với
                ghim xanh. Phóng to quanh ghim bằng nút +. Mỗi lượt tối đa 500
                điểm.
              </p>
              <div className="space-y-3 my-4 text-sm leading-relaxed">
                <p>
                  Chọn mã tuyến hoặc nhập số rồi bấm vé. Đúng được 100 điểm. Sai
                  mất một vé và đứt chuỗi. Mở gợi ý giảm còn 70 rồi 40 điểm.
                </p>
                <p>
                  Hỏi bác tài để loại hai đáp án hoặc lộ ký tự đầu. Bản đồ cho
                  thêm manh mối. Vé tháng bỏ qua một câu mà vẫn giữ chuỗi. Mỗi
                  quyền dùng một lần mỗi lượt.
                </p>
                <p>
                  Sinh tồn chạm đáp án để chốt ngay. Đúng thêm 3 giây. Đồng hồ
                  vẫn chạy khi đọc hướng dẫn. Tuyến hôm nay có 3 lần đoán, không
                  có trợ giúp, đổi lúc 0 giờ Việt Nam.
                </p>
                <p>
                  Nối chuyến dùng sơ đồ riêng, đi được hai chiều. Khi ngập,
                  tuyến bị chặn đã bị loại khỏi sơ đồ. Các sự kiện là tình huống
                  giả lập.
                </p>
                <p>
                  Thông báo bằng giọng tổng hợp, cảnh vẽ minh họa. Tư liệu nhiều
                  thời kỳ, không dùng để tra cứu chuyến đang chạy.
                </p>
              </div>
            </>
          )}
          <button className="primary mt-4" onClick={() => show("")}>
            {turn || atlas ? "Tiếp tục" : "Đã hiểu"}
          </button>
        </dialog>
      )}
    </>
  );
}
