export default function Scene({ kind }: { kind: string }) {
  const wheel = kind === "wheel",
    school = kind === "school";
  return (
    <svg
      className="scene"
      viewBox="0 0 440 150"
      aria-label="Manh mối địa danh"
      role="img"
    >
      <rect width="440" height="150" fill="#8ae3ff" />
      <circle cx="365" cy="37" r="25" fill="#ffdc5e" />
      <path
        fill="#fff"
        d="M0 43Q20 18 41 32Q60 2 84 31Q110 22 123 43ZM265 48Q285 27 304 38Q321 18 347 48Z"
      />
      <path
        fill="#51b7cf"
        d="M0 125V80H27V50H59V92H88V64H145V125H318V84H353V65H415V93H440V131Z"
      />
      <path
        fill={kind === "boat" ? "#189ecf" : "#4abb7b"}
        d="M0 113H440V150H0Z"
      />
      <g stroke="#132947" strokeWidth="3" strokeLinejoin="round" fill="#fff0bc">
        {wheel && (
          <>
            <path d="M180 137L220 55L260 137Z" />
            <circle cx="220" cy="66" r="54" fill="#d0faff" />
            {Array.from({ length: 10 }, (_, i) => (
              <g key={i} transform={"rotate(" + 36 * i + " 220 66)"}>
                <path d="M220 66V12" />
                <circle
                  cx="220"
                  cy="12"
                  r="8"
                  fill={i % 2 ? "#ff5662" : "#ffbe22"}
                />
              </g>
            ))}
            <circle cx="220" cy="66" r="11" fill="#fa6242" />
          </>
        )}
        {kind === "plane" && (
          <>
            <path
              d="M96 127L103 64H124L130 127ZM85 43H143L128 69H100Z"
              fill="#ebffff"
            />
            <path d="M114 43V16M96 55H131" />
            <path
              fill="white"
              d="M158 71L188 75L233 56L179 33L198 26L268 43Q344 8 344 35L277 69L244 118L226 123L236 80L187 93L147 80Z"
            />
            <path fill="#4a74ff" d="M155 75L139 46L151 42L185 76Z" />
          </>
        )}
        {(school || kind === "clock" || kind === "gate") && (
          <>
            <path d="M85 128V78H355V128Z" />
            <path fill="#eb6540" d="M75 78L105 52H339L365 78Z" />
            {[100, 128, 156, 268, 296, 324].map((x) => (
              <rect
                key={x}
                x={x}
                y="88"
                width="16"
                height="35"
                fill="#29678b"
              />
            ))}
            <path d="M183 128V44H257V128Z" />
            <path fill="#14395a" d="M201 128V108A19 19 0 0 1 239 108V128Z" />
            <path fill="#e55435" d="M170 44L220 12L270 44Z" />
            {school ? (
              <>
                <path fill="#1a497f" d="M165 63L220 42L275 63L220 81Z" />
                <path d="M269 64V92" />
              </>
            ) : kind === "gate" ? (
              <>
                <path
                  fill="#f93"
                  d="M155 48Q183 55 220 7Q260 55 285 48L270 62H170Z"
                />
                {[111, 330].map((x) => (
                  <ellipse key={x} cx={x} cy="85" rx="14" ry="18" fill="#f54" />
                ))}
              </>
            ) : (
              <>
                <circle cx="220" cy="63" r="18" fill="white" />
                <path d="M220 49V63L230 68" fill="none" />
              </>
            )}
          </>
        )}
        {kind === "boat" && (
          <>
            <path fill="#fff" d="M101 94H338L312 126H133Z" />
            <path fill="#ffd45a" d="M146 94V58H298V94ZM183 58V30H258V58Z" />
            {[163, 196, 229, 262].map((x) => (
              <rect
                key={x}
                x={x}
                y="68"
                width="18"
                height="16"
                fill="#154376"
              />
            ))}
            <path d="M47 138H172M227 137H343" stroke="#fff" />
          </>
        )}
        {kind === "sun" && (
          <>
            <path
              fill="#1986ab"
              d="M95 131L148 49L178 70L223 14L305 77L332 131Z"
            />
            <path
              fill="#ffcc42"
              d="M175 74Q218 34 265 74L255 112Q220 146 185 112Z"
            />
            <path
              d="M193 86H207M231 86H245M202 106Q220 118 237 106"
              fill="none"
            />
            <path
              d="M152 138L179 102M285 138L262 105"
              stroke="white"
              strokeWidth="10"
            />
          </>
        )}
        {kind === "tunnel" && (
          <>
            <path fill="#88472b" d="M48 139Q102 28 219 38Q355 25 400 139Z" />
            <path fill="#183031" d="M170 137V98Q220 28 270 98V137Z" />
            <path fill="#fdbd5a" d="M155 132V77H286V132H267V94H174V132Z" />
            <path
              d="M110 95L96 18M121 85L140 24M324 91L350 20"
              stroke="#007e56"
              strokeWidth="10"
            />
          </>
        )}
      </g>
    </svg>
  );
}
