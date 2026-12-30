import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { Route } from "../data/routes";
export default function Announcement({
  route,
  audio,
}: {
  route: Route;
  audio: boolean;
}) {
  const el = useRef<HTMLAudioElement>(null),
    [text, show] = useState(false);
  function play() {
    const a = el.current;
    if (!a) return;
    a.currentTime = 0;
    a.play().catch(() => show(true));
  }
  useEffect(() => {
    if (!audio) el.current?.pause();
  }, [audio]);
  return (
    <div>
      <audio
        preload="none"
        ref={el}
        src={
          (window as Window & { busClips?: Record<string, string> }).busClips?.[
            route.number
          ] || "/voices/" + route.number.replace("/", "_") + ".mp3"
        }
      />
      <button type="button" disabled={!audio} className="listen" onClick={play}>
        <Play size={19} />
        {audio ? "Nghe thông báo" : "Bật loa trên thanh đầu trang"}
      </button>
      <button className="underline mt-2 text-sm" onClick={() => show(!text)}>
        {text ? "Ẩn lời loa" : "Xem phụ đề"}
      </button>
      {text && <p>{route.voice}</p>}
    </div>
  );
}
