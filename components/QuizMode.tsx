export default function QuizMode({
  options,
  value,
  select,
  hidden,
  vehicle,
}: {
  options: string[];
  value: string;
  select: (s: string) => void;
  hidden: string[];
  vehicle: boolean;
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {options.map((o, i) => (
        <button
          key={o}
          type="button"
          disabled={hidden.includes(o)}
          aria-pressed={value === o}
          className={"option " + (vehicle ? "small" : "")}
          onClick={() => select(o)}
        >
          <span>{"ABCD"[i]}</span>
          {hidden.includes(o) ? "—" : o}
        </button>
      ))}
    </div>
  );
}
