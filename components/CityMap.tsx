import { useState } from "react";
import { coord, xy, type Point } from "../data/places";
const areas: [string, number, number][] = [
  ["Q.12", 232, 72],
  ["Hóc Môn", 53, 105],
  ["Gò Vấp", 340, 132],
  ["Tân Bình", 199, 240],
  ["Phú Nhuận", 329, 250],
  ["Bình Thạnh", 453, 226],
  ["Tân Phú", 104, 299],
  ["Q.10", 258, 365],
  ["Q.11", 176, 377],
  ["Q.3", 330, 319],
  ["Q.1", 375, 349],
  ["Q.5", 289, 411],
  ["Q.6", 141, 452],
  ["Bình Tân", 54, 397],
  ["Q.8", 236, 503],
  ["Q.4", 405, 431],
  ["Q.7", 442, 550],
  ["Thủ Thiêm", 519, 372],
  ["Thảo Điền", 539, 253],
];
const roads = [
  "M20 0L120 87L218 251L275 311L379 376L428 397",
  "M0 370L87 260L119 86L252 61L418 31L600 13",
  "M0 537L66 492L157 441L252 425L331 398L392 373L443 325",
  "M88 262L207 251L288 243L332 254L418 258L527 278L600 254",
  "M127 282L174 357L202 453",
  "M271 438L259 352L226 290L216 247",
  "M165 350L268 370L321 364L384 370",
  "M86 425L210 416L349 382",
  "M382 600L385 513L366 435L393 383L439 281L446 185L502 123",
  "M0 514L264 549L410 527L600 549",
  "M88 87L105 46L267 117L347 188L346 281L432 343",
  "M272 315L360 315L440 258L465 245",
  "M269 353L348 318L391 285L381 112",
  "M82 453L165 403L228 365L320 296L356 245",
  "M66 491L139 506L268 441L369 400L477 436L600 407",
];
function Pin({ p, color, zoom }: { p: Point; color: string; zoom: number }) {
  const { x, y } = xy(p);
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + 1 / zoom + ")"}>
      <circle r="8" fill={color} stroke="white" strokeWidth="3" />
      <path
        d="M0 -3Q-31 -36 -16 -48A22 22 0 0 1 16 -48Q31 -36 0 -3Z"
        fill={color}
        stroke="#102443"
        strokeWidth="3"
      />
      <circle cy="-33" r="8" fill="white" />
    </g>
  );
}
export default function CityMap({
  pin,
  goal,
  set,
}: {
  pin: Point | null;
  goal: Point | null;
  set?: (p: Point) => void;
}) {
  const [zoom, z] = useState(1),
    [center, focus] = useState({ x: 300, y: 300 });
  const size = 600 / zoom;
  const start = (v: number) => Math.max(0, Math.min(600 - size, v - size / 2));
  const x = start(center.x),
    y = start(center.y);
  const a = pin && xy(pin),
    b = goal && xy(goal);
  function zoomIn() {
    focus(a || b || { x: 300, y: 300 });
    z(zoom === 1 ? 2 : 3);
  }
  return (
    <div className="mapframe">
      <svg
        viewBox={[x, y, size, size].join(" ")}
        role="img"
        aria-label="Sơ đồ khu vực trung tâm TP.HCM, phía trên là hướng bắc"
        style={{ cursor: set ? "crosshair" : "default" }}
        onClick={(e) => {
          if (!set) return;
          const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(
            e.currentTarget.getScreenCTM()!.inverse(),
          );
          set(coord(pt.x, pt.y));
        }}
      >
        <defs>
          <pattern
            id="blocks"
            width="40"
            height="33"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-19)"
          >
            <rect width="40" height="33" fill="#fff8e9" />
            <rect width="36" height="29" rx="4" fill="#ede8d7" />
            <path d="M17 0V29M18 13H36" stroke="#faf5e7" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="600" height="600" fill="url(#blocks)" />
        <g fill="#b6dea5">
          <path d="M0 0H182L95 62L57 131L0 145ZM294 0L332 66L465 17L433 0ZM0 513L206 565L224 600H0ZM510 517L600 407V600H489Z" />
          <ellipse cx="152" cy="401" rx="24" ry="17" />
          <ellipse cx="408" cy="308" rx="14" ry="12" />
          <path d="M114 129L311 164L292 229L135 208Z" />
        </g>
        <g fill="none" stroke="#79c9ed" strokeLinecap="round">
          <path
            strokeWidth="23"
            d="M502 -10Q569 94 471 113C396 128 391 33 366 79S464 163 473 193C550 196 539 104 590 142S568 255 510 263C476 271 511 319 463 320S445 353 410 367C387 396 477 393 466 443S430 488 493 488Q560 466 573 600"
          />
          <path
            strokeWidth="8"
            d="M0 476L171 473L205 468L304 442L347 421L404 388M104 600L238 491L307 458L451 440M0 361L171 452L213 464M259 275Q260 315 302 292T358 298T437 325"
          />
        </g>
        <g fill="none" strokeLinejoin="round">
          {roads.map((d, i) => (
            <path key={i} d={d} stroke="#d4c8ae" strokeWidth="8" />
          ))}
          {roads.map((d, i) => (
            <path
              key={i}
              d={d}
              stroke={i < 4 ? "#ffcf68" : "#fff"}
              strokeWidth="5"
            />
          ))}
        </g>
        <g transform="rotate(10 214 186)" fill="#80939b">
          <rect x="132" y="173" width="165" height="7" rx="3" />
          <rect x="149" y="187" width="145" height="7" rx="3" />
        </g>
        <path
          d="M380 378L405 354L422 334L451 276L525 276L599 259"
          stroke="#2879b9"
          strokeDasharray="9 6"
          fill="none"
          strokeWidth="4"
        />
        <g
          textAnchor="middle"
          fontSize={zoom === 1 ? 19 : 13}
          fill="#596270"
          stroke="#fffdf0"
          paintOrder="stroke"
          strokeWidth="4"
        >
          {areas.map(([name, u, v]) => (
            <text key={name} x={u} y={v}>
              {name}
            </text>
          ))}
        </g>
        <g
          fill="#345168"
          fontSize={zoom === 1 ? 14 : 11}
          stroke="white"
          strokeWidth="3"
          paintOrder="stroke"
        >
          <text x="238" y="88" transform="rotate(-12 238 88)">
            Quốc lộ 1
          </text>
          <text x="168" y="273" transform="rotate(-6 168 273)">
            Cộng Hòa
          </text>
          <text x="209" y="462" transform="rotate(-19 209 462)">
            Võ Văn Kiệt
          </text>
          <text x="269" y="565">
            Nguyễn Văn Linh
          </text>
          <text x="482" y="423" transform="rotate(-75 482 423)">
            Sông Sài Gòn
          </text>
        </g>
        {a && b && (
          <line
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="#1f254c"
            strokeDasharray="7 4"
            strokeWidth={4 / zoom}
          />
        )}
        {pin && <Pin p={pin} color="#ff6548" zoom={zoom} />}
        {goal && <Pin p={goal} color="#008264" zoom={zoom} />}
      </svg>
      <div className="north">↑ B</div>
      <div className="scale" style={{ width: 6.1 * zoom + "%" }}>
        1 km
      </div>
      <div className="zooms">
        <button aria-label="Phóng to" disabled={zoom === 3} onClick={zoomIn}>
          +
        </button>
        <button
          aria-label="Thu nhỏ"
          disabled={zoom === 1}
          onClick={() => z(zoom - 1)}
        >
          −
        </button>
      </div>
    </div>
  );
}
