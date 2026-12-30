import { useState } from "react";
import { Trophy, Share2, RotateCcw } from "lucide-react";
import { rank, type Mode, names } from "../utils/game";
export type Result = {
  score: number;
  count: number;
  correct: number;
  mode: Mode;
  reason: string;
  date: string;
  grid: string;
  solution: string;
};
export default function GameOverModal({
  result: r,
  replay,
  home,
}: {
  result: Result;
  replay: () => void;
  home: () => void;
}) {
  const [status, set] = useState("");
  const atlas = r.mode === "pin" || r.mode === "locate";
  const daily = r.mode === "daily";
  const msg =
    "🚌 Thánh Bắt Bus TP.HCM • " +
    names[r.mode] +
    " • " +
    r.date +
    "\n" +
    (daily
      ? r.grid
      : atlas
        ? r.reason
        : rank(r.score) + " · " + r.correct + " câu đúng") +
    " · " +
    r.score +
    " điểm\n" +
    (location.protocol === "file:" ? "Bạn thử xem!" : location.origin + "/");
  async function copy() {
    try {
      await navigator.clipboard.writeText(msg);
      set("Đã sao chép!");
    } catch {
      set("Chọn nội dung bên dưới để sao chép.");
    }
  }
  return (
    <div className="center">
      <Trophy size={55} fill="#ffcc32" className="mx-auto" />
      <p className="mt-3">{r.reason}</p>
      <h2>{daily ? r.grid : rank(r.score)}</h2>
      <p className="my-4">
        {r.score} điểm{" "}
        {atlas
          ? "/ 2.500"
          : " · " + r.correct + " câu đúng · " + r.count + " tuyến"}
      </p>
      {daily ? (
        <>
          <p>{r.solution}</p>
          <p>Hẹn bạn ngày mai lúc 0 giờ Việt Nam!</p>
        </>
      ) : (
        <button className="primary" onClick={replay}>
          <RotateCcw />
          Chơi lại
        </button>
      )}
      <button className="secondary" onClick={copy}>
        <Share2 />
        Chia sẻ kết quả
      </button>
      <p role="status">{status}</p>
      {status.startsWith("Chọn") && (
        <textarea
          readOnly
          onFocus={(e) => e.target.select()}
          value={msg}
          className="w-full p-3"
        />
      )}
      <button className="more" onClick={home}>
        Về bến chính
      </button>
    </div>
  );
}
