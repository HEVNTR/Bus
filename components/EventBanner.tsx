import { Turn } from "../utils/game";
export default function EventBanner({
  turn: t,
  seconds,
}: {
  turn: Turn;
  seconds: number;
}) {
  if (t.event === "normal") return null;
  return (
    <div className="event">
      {t.event === "traffic"
        ? "🚦 Kẹt xe " + t.zone + " · Đồng hồ ×1,5"
        : t.event === "fast"
          ? "⚡ Xe tăng tốc · Đồng hồ ×2 · Điểm ×2"
          : t.event === "double"
            ? "🎉 Chuyến may mắn · Điểm ×2"
            : "🌧 Ngập " +
              t.zone +
              " · Tránh tuyến " +
              t.puzzle?.closed +
              " (giả lập)"}
      {t.time > 0 && " · " + seconds + "s"}
    </div>
  );
}
