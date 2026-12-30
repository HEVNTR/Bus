const fleet =
  "https://www.vingroup.net/tin-tuc-su-kien/bai-viet/4827/vinbus-van-hanh-9-tuyen-buyt-dien-moi-tai-tphcm";
const d4 =
  "https://www.vinbus.vn/vinbus-chinh-thuc-van-hanh-tuyen-xe-buyt-dien-dau-tien-tai-thanh-pho-ho-chi-minh";
// Đáp án đúng đứng đầu, trò chơi tự đảo vị trí.
export const vehicles = [
  {
    q: "VinBus dùng hai dòng xe nào cho 9 tuyến gồm 32, 38 và 45 từ tháng 3/2026?",
    answers: [
      "EB 6 và EB 8",
      "EB 6 và GB 10",
      "B80 và B55",
      "City và Aero City",
    ],
    fact: "VinFast sản xuất cả hai dòng xe điện cho đợt chuyển đổi này.",
    url: fleet,
  },
  {
    q: "Khi ra mắt ở TP.HCM năm 2022, xe VinBus tuyến D4 chạy bằng gì?",
    answers: ["Điện", "Dầu diesel", "Khí nén CNG", "Xăng"],
    fact: "D4 là tuyến buýt điện đầu tiên của VinBus tại TP.HCM.",
    url: d4,
  },
  {
    q: "Hãng nào sản xuất đội xe điện mà VinBus đưa lên tuyến 53 và 93 tháng 3/2026?",
    answers: ["VinFast", "Hyundai", "Samco", "Mercedes-Benz"],
    fact: "Hai tuyến nằm trong nhóm chuyển đổi sang xe VinFast EB 6 và EB 8.",
    url: fleet,
  },
  {
    q: "Đợt chuyển đổi tháng 3/2026 gồm tuyến 127, 140 và 148 dùng tổng cộng bao nhiêu xe điện trên cả 9 tuyến?",
    answers: ["169 xe", "93 xe", "127 xe", "148 xe"],
    fact: "169 là tổng số xe EB 6 và EB 8 của cả đợt.",
    url: fleet,
  },
];
