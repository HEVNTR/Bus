let ctx: AudioContext | undefined;
export function sound(kind: "ticket" | "right" | "horn", enabled: boolean) {
  if (!enabled) return;
  try {
    const c = (ctx ??= new AudioContext());
    if (c.state === "suspended") void c.resume();
    const notes =
      kind === "ticket"
        ? [980]
        : kind === "right"
          ? [523, 659, 784]
          : [196, 247];
    notes.forEach((frequency, i) => {
      const osc = c.createOscillator(),
        g = c.createGain(),
        horn = kind === "horn";
      const t = c.currentTime + (horn ? 0 : i * 0.085),
        length = horn ? 0.34 : 0.15;
      osc.type = horn ? "sawtooth" : "sine";
      osc.frequency.value = frequency;
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(horn ? 0.035 : 0.13, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, t + length);
      osc.connect(g).connect(c.destination);
      osc.start(t);
      osc.stop(t + length);
    });
  } catch {
    /* Trình duyệt không hỗ trợ âm thanh vẫn chơi được. */
  }
}
