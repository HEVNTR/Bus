import { useState } from "react";
import { ArrowLeft, MapPin, Lightbulb } from "lucide-react";
import { places, meters, pinScore, type Point } from "../data/places";
import { shuffle } from "../utils/game";
import { sound } from "../utils/sound";
import CityMap from "./CityMap";
function rounds() {
  return shuffle(places)
    .slice(0, 5)
    .map((place) => ({
      place,
      options: shuffle([
        place,
        ...shuffle(places.filter((x) => meters(x, place) > 1600)).slice(0, 3),
      ]),
    }));
}
export default function MapGame({
  reverse,
  audio,
  exit,
  done,
}: {
  reverse: boolean;
  audio: boolean;
  exit: () => void;
  done: (score: number, hits: number) => void;
}) {
  const [game] = useState(rounds),
    [i, index] = useState(0),
    [pin, set] = useState<Point | null>(null),
    [hint, help] = useState(false),
    [show, reveal] = useState(false),
    [score, add] = useState(0),
    [hits, hit] = useState(0);
  const { place, options } = game[i];
  const d = pin ? meters(pin, place) : Infinity;
  const gain = reverse ? (d === 0 ? 500 : 0) : pinScore(d);
  const close = reverse ? d === 0 : d <= 1000;
  const distance =
    d >= 1000 ? (d / 1000).toFixed(2).replace(".", ",") + " km" : d + " m";
  function confirm() {
    if (show || !pin) return;
    add(score + gain);
    hit(hits + Number(close));
    reveal(true);
    sound(gain ? "right" : "horn", audio);
  }
  function next() {
    if (i === 4) return done(score, hits);
    index(i + 1);
    set(null);
    help(false);
    reveal(false);
  }
  return (
    <main className="game mapgame">
      <div className="flex justify-between items-center">
        <button onClick={exit} className="flex items-center">
          <ArrowLeft size={18} /> Về bến
        </button>
        <span>Điểm {i + 1}/5</span>
        <b>{score} / 2.500 đ</b>
      </div>
      <section className="atlas">
        <h2>{reverse ? "Ghim xanh ở đâu?" : place.name}</h2>
        <p>
          {reverse
            ? "Chọn địa điểm đúng với vị trí trên sơ đồ."
            : "Tuyến " + place.bus + (show ? " · So sánh hai vị trí" : " · Chạm để ghim, chạm lại để chỉnh.")}
        </p>
      </section>
      <CityMap
        key={i + "-" + show}
        pin={reverse && !show ? null : pin}
        goal={reverse || show ? place : null}
        set={reverse || show ? undefined : set}
      />
      {show ? (
        <section aria-live="polite">
          <div className="answerMap">
            <b>+{gain} điểm</b> ·{" "}
            {reverse
              ? close
                ? "Chính xác!"
                : "Đáp án là " + place.name
              : "Lệch " + distance}
            <p>
              {place.name} · Tuyến {place.bus}
            </p>
            <small>{place.tip}</small>
            {(!reverse || !close) && (
              <p className="keys">🔴 Bạn chọn　 🟢 Mốc đáp án</p>
            )}
          </div>
          <button className="primary" onClick={next}>
            {i === 4 ? "Xem kết quả" : "Điểm tiếp theo →"}
          </button>
        </section>
      ) : (
        <>
          {reverse && (
            <div className="grid grid-cols-2 gap-2 my-3">
              {options.map((p) => (
                <button
                  key={p.name}
                  className="where"
                  aria-pressed={pin === p}
                  onClick={() => set(p)}
                >
                  {p.name}
                </button>
              ))}
            </div>
          )}
          {hint ? (
            <div className="mapHint my-3">{place.tip}</div>
          ) : (
            <button className="more my-3" onClick={() => help(true)}>
              <Lightbulb size={17} />
              Gợi ý khu vực
            </button>
          )}
          <button className="primary" disabled={!pin} onClick={confirm}>
            <MapPin size={19} />
            {reverse ? "Chốt địa điểm" : "Chốt ghim"}
          </button>
          <p className="note mt-2">
            {reverse
              ? "Đúng +500 điểm."
              : "Trong 250 m được 500 điểm, giảm dần về 0 ở 6 km. Ghim trong 1 km tính là gần đúng."}{" "}
            Sơ đồ minh họa theo tên quận quen dùng. Bấm + để phóng to quanh
            ghim.
          </p>
        </>
      )}
    </main>
  );
}
