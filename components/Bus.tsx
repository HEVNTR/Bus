export default function Bus({ type }: { type: number }) {
  const c = ["#21cb87", "#4e97ff", "#faffee", "#ff6255"][type],
    double = type === 3;
  return (
    <svg width="70" height="50" viewBox="0 0 94 64" aria-hidden>
      <g stroke="#122d4d" strokeWidth="2.8" strokeLinejoin="round">
        <rect
          x="5"
          y={double ? 3 : 15}
          width="84"
          height={double ? 50 : 38}
          rx="9"
          fill={c}
        />
        {[30, ...(double ? [12] : [])].map((y) => (
          <g key={y}>
            {[11, 32, 49, 66].map((x) => (
              <rect
                key={x}
                x={x}
                y={y - 5}
                width={x === 11 ? 16 : 12}
                height="11"
                rx="2"
                fill="#bff7ff"
              />
            ))}
          </g>
        ))}
        <path
          d="M7 43H87"
          stroke={type === 2 ? "#17ae62" : "#ffdf58"}
          strokeWidth="5"
        />
        {[22, 70].map((x) => (
          <circle key={x} cx={x} cy="53" r="7" fill="#405775" />
        ))}
        <path d="M8 46H15" stroke="white" />
      </g>
    </svg>
  );
}
