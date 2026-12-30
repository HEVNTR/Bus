// Mốc tham chiếu của trò chơi, không phải tọa độ cột dừng.
export type Place = {
  name: string;
  lat: number;
  lon: number;
  bus: string;
  tip: string;
};
const place = (
  name: string,
  lat: number,
  lon: number,
  bus: string,
  tip: string,
): Place => ({ name, lat, lon, bus, tip });
export const places = [
  place(
    "Chợ Bến Thành",
    10.77257,
    106.69802,
    "03, 19, 20",
    "Quận 1, ngay phía đông Công viên 23/9.",
  ),
  place(
    "Ga Sài Gòn",
    10.7822,
    106.67716,
    "07",
    "Quận 3, đường Nguyễn Thông, phía tây bắc trung tâm.",
  ),
  place(
    "Bến xe Miền Tây",
    10.74072,
    106.61824,
    "02, 10, 32",
    "Bình Tân, trên đường Kinh Dương Vương, phía tây Chợ Lớn.",
  ),
  place(
    "Bến xe Miền Đông cũ",
    10.81491,
    106.71129,
    "67, 121",
    "Bình Thạnh, phía bắc Hàng Xanh, gần sông Sài Gòn.",
  ),
  place(
    "Bến xe buýt Chợ Lớn",
    10.751318,
    106.651962,
    "01, 05, 94",
    "Gần chợ Bình Tây, phía đông Bến xe Miền Tây.",
  ),
  place(
    "Công viên Đầm Sen",
    10.76433,
    106.63853,
    "11, 15, 38",
    "Quận 11, phía bắc Chợ Lớn và phía tây trường Bách Khoa.",
  ),
  place(
    "Ga Ba Son",
    10.78148,
    106.70757,
    "01",
    "Sát bờ tây sông Sài Gòn, gần cầu Ba Son.",
  ),
  place(
    "Ga Công viên Văn Thánh",
    10.79606,
    106.71551,
    "160",
    "Đông nam ngã tư Hàng Xanh, phía tây cầu Sài Gòn.",
  ),
  place(
    "Bến xe An Sương",
    10.84433,
    106.63192,
    "04, 33, 74",
    "Tây bắc sân bay, gần giao Quốc lộ 1 và Quốc lộ 22.",
  ),
  place(
    "Sân bay Tân Sơn Nhất",
    10.8181,
    106.6557,
    "109, 119, 152",
    "Ghim giữa khu đường băng, phía bắc đường Cộng Hòa.",
  ),
  place(
    "Công viên phần mềm Quang Trung",
    10.85389,
    106.62833,
    "24, 55",
    "Quận 12, gần khu An Sương, góc tây bắc sơ đồ.",
  ),
  place(
    "Ngã tư Hàng Xanh",
    10.80144,
    106.71132,
    "159",
    "Bình Thạnh, giao Điện Biên Phủ và Xô Viết Nghệ Tĩnh.",
  ),
  place(
    "Nhà hát Thành phố",
    10.7767,
    106.70322,
    "155",
    "Đường Đồng Khởi, giữa chợ Bến Thành và ga Ba Son.",
  ),
  place(
    "Thảo Cầm Viên",
    10.78806,
    106.70472,
    "D1",
    "Cuối đường Lê Duẩn, gần cầu Thị Nghè.",
  ),
  place(
    "Chợ Bình Tây",
    10.749375,
    106.651078,
    "01 (tên cũ)",
    "Quận 6, gần kênh Tàu Hủ, sát bến xe Chợ Lớn.",
  ),
  place(
    "Công viên 23/9",
    10.7694,
    106.6938,
    "27",
    "Dọc Phạm Ngũ Lão, ngay phía tây nam chợ Bến Thành.",
  ),
  place(
    "Đại học Tôn Đức Thắng",
    10.73284,
    106.69879,
    "31, 86",
    "Quận 7, đường Nguyễn Hữu Thọ, phía nam kênh Tẻ.",
  ),
  place(
    "Chợ An Đông",
    10.7582,
    106.6722,
    "11",
    "Quận 5, giữa Chợ Lớn và khu trung tâm.",
  ),
];
export type Point = Pick<Place, "lat" | "lon">;
export function xy(p: Point) {
  return { x: (p.lon - 106.602) * 4000, y: (10.865 - p.lat) * 4000 };
}
export function coord(x: number, y: number): Point {
  return { lat: 10.865 - y / 4000, lon: 106.602 + x / 4000 };
}
export function meters(a: Point, b: Point) {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) *
      Math.cos(b.lat * rad) *
      Math.sin(((b.lon - a.lon) * rad) / 2) ** 2;
  return Math.round(12742000 * Math.asin(Math.sqrt(h)));
}
export function pinScore(d: number) {
  return d <= 250
    ? 500
    : d >= 6000
      ? 0
      : Math.max(1, Math.round((500 * (6000 - d)) / 5750));
}
