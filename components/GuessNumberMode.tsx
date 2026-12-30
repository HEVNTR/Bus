import { Lightbulb } from "lucide-react";
export default function GuessNumberMode({
  value,
  select,
  level,
  more,
  prefix,
}: {
  value: string;
  select: (s: string) => void;
  level: number;
  more: () => void;
  prefix: string;
}) {
  return (
    <>
      <input
        className="option w-full"
        aria-label="Số hiệu tuyến"
        autoComplete="off"
        maxLength={6}
        value={value}
        placeholder="Nhập số tuyến, ví dụ 08 hoặc D4"
        onChange={(e) => select(e.target.value.toUpperCase())}
      />
      {prefix && (
        <p className="mt-3">
          Bác tài mách ký tự đầu là <b>{prefix}</b>
        </p>
      )}
      {level < 2 && (
        <button type="button" className="more" onClick={more}>
          <Lightbulb size={18} /> Mở thêm gợi ý (−30 điểm gốc)
        </button>
      )}
    </>
  );
}
