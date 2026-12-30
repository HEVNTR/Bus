import {
  BusFront,
  Volume2,
  VolumeX,
  CircleHelp,
  Trophy,
  Ticket,
  Flame,
} from "lucide-react";
export default function Header({
  best,
  audio,
  toggle,
  help,
  stats,
  home,
}: {
  best: number;
  audio: boolean;
  toggle: () => void;
  help: () => void;
  home: () => void;
  stats: null | { score: number; streak: number; lives: number };
}) {
  return (
    <header>
      <nav className="wrap flex items-center gap-2">
        <button
          className="brand flex items-center gap-2 mr-auto"
          onClick={home}
        >
          <span className="logo">
            <BusFront size={25} />
          </span>{" "}
          BẮT BUS
        </button>
        <div className="best flex gap-2 items-center">
          <Trophy size={19} fill="#ffbd22" />
          <span>Kỷ lục</span> {best}
        </div>
        <button
          className="square"
          aria-label={audio ? "Tắt âm thanh" : "Bật âm thanh"}
          onClick={toggle}
        >
          {audio ? <Volume2 /> : <VolumeX />}
        </button>
        <button className="square" aria-label="Cách chơi" onClick={help}>
          <CircleHelp />
        </button>
      </nav>
      {stats && (
        <div className="stats flex justify-between items-center">
          <span>
            Điểm <b>{stats.score}</b>
          </span>
          <span className="flex gap-1 items-center">
            <Flame fill="#ff8b39" size={20} />
            Chuỗi <b>{stats.streak}</b>
          </span>
          <div className="flex" aria-label={stats.lives + " vé"}>
            {[0, 1, 2].map((i) => (
              <Ticket
                key={i}
                size={26}
                fill={i < stats.lives ? "#ffca25" : "#ccc"}
                style={{
                  transform: "rotate(-25deg)",
                  opacity: i < stats.lives ? 1 : 0.25,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
