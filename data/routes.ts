import archive from "./archive.json";
import { routes as classic } from "./classic";
export const empty = archive.filter((r) => !r.name);
const sites: Record<string, string> = {
  "30": "Từ Chợ Tân Hương đến Bến xe buýt Văn Thánh.",
  "55": "Từ Công viên phần mềm Quang Trung đến Bến xe buýt Văn Thánh.",
  "104": "Từ Bến xe An Sương tới Bến xe buýt Văn Thánh.",
  "48": "Đi Chợ Hiệp Thành từ Bến xe buýt Tân Phú.",
  "146": "Đi Chợ Hiệp Thành từ Bến xe Miền Đông.",
  "61": "Đến Khu công nghiệp Lê Minh Xuân, xuất phát ở Bến xe Chợ Lớn.",
  "73": "Đến Khu công nghiệp Lê Minh Xuân từ Chợ Bình Chánh.",
  "114": "Xe đi Dần Xây, khởi hành tại Bình Khánh.",
  "115": "Xe đi Dần Xây, khởi hành tại Cần Thạnh.",
  "123": "Từ khu H của Phú Mỹ Hưng đi Quận 1.",
  "124": "Từ khu S của Phú Mỹ Hưng đi Quận 1.",
  D2: "Đi Crescent Mall từ Sky Garden trên đường Phạm Văn Nghị.",
  D3: "Đi Crescent Mall từ Riverside Resident ở Tân Phú.",
  "01": "Ga Ba Son thuộc tuyến metro số 1. Đầu kia ở khu Chợ Lớn.",
  "02": "Bến xe Miền Tây là điểm cuối. Tên tuyến cũ có An Lạc.",
  "07": "Từ Gò Vấp, xe qua Ga Sài Gòn trước khi đến Chợ Lớn.",
  "08": "Điểm cuối là Đại học Quốc gia TP.HCM, có cả ký túc xá khu A và khu B.",
  "10": "Từ Đại học Quốc gia TP.HCM, xe đi về bến đón khách liên tỉnh miền Tây.",
  "11": "Đi Đầm Sen qua Chợ An Đông và Đại học Sư phạm TP.HCM.",
  "19": "Đến Đại học Quốc gia TP.HCM qua Khu chế xuất Linh Trung.",
  "24": "Qua Công viên phần mềm Quang Trung để tới Bến xe buýt Hóc Môn.",
  "32": "Đích đến là Bến xe Ngã Tư Ga. Bảng có xe VinFast GB8 và Samco City I.51 CNG.",
  "33": "Từ Bến xe An Sương qua Suối Tiên đi ký túc xá khu A của Đại học Quốc gia.",
  "38": "Qua Cống Quỳnh và Bến Thành để tới Đầm Sen.",
  "40": "Đến Bến xe Ngã Tư Ga từ bến xe liên tỉnh phía đông thành phố.",
  "45": "Từ Đại học Kinh tế TP.HCM qua Bến Thành, hướng về Bến xe Miền Đông.",
  "53": "Đến ký túc xá khu B Đại học Quốc gia, khởi hành ở Lê Hồng Phong.",
  "58": "Từ Bến xe Ngã Tư Ga đến một khu công nghiệp có tên chỉ hướng Đông Nam.",
  "59": "Điểm đến là Bến xe Ngã Tư Ga, khởi hành ở bến xe phía nam thuộc Quận 8.",
  "62": "Lộ trình Quận 8 – Thới An, có KimLong B30EV trong bảng.",
  "64": "Lộ trình Quận 8 – Thới An, có VinFast EB6 trong bảng.",
  "87": "Củ Chi đi An Nhơn Tây. Mã có hai chữ số, bảng ghi Kim Long B30EV.",
  "103": "Qua Tân Sơn Nhất trước khi tới Bến xe Ngã Tư Ga.",
  "109": "Đến nhà ga T3 của sân bay Tân Sơn Nhất từ bến xe buýt khu trung tâm.",
  "120": "Tuyến vòng khu vực trung tâm, bảng ghi xe Samco Allergio LI 29.",
  "131": "Củ Chi đi An Nhơn Tây. Tìm mã gồm ba chữ số.",
  "150":
    "Tên cũ có Hàng Xanh, Suối Tiên và Ngã ba Tân Vạn. Khởi hành ở Chợ Lớn.",
  "155": "Từ Ga Bến Thành tới Nhà hát Thành phố, trong khu trung tâm.",
  "156": "Đi từ Ga Bến Thành đến Ga Hòa Hưng.",
  "160": "Đầu bến là Ga Văn Thánh, xe đi về khu đô thị có Landmark 81.",
  "161": "Tới Bến xe Ngã Tư Ga từ Bến xe buýt Văn Thánh.",
  "168": "Đi từ Đại học Ngân hàng đến Ga Thủ Đức.",
  "179": "Chỉ chạy nội khu Vinhomes Grand Park, không đi về trung tâm.",
  D4: "Xuất phát từ Vinhomes Grand Park trên tuyến VinBus ra mắt năm 2022.",
};
export const routes = archive
  .filter((r) => r.name)
  .map((r) => {
    const number = r.number;
    const name = r.name
      .replaceAll("Ngã 4 Ga", "Ngã Tư Ga")
      .replaceAll("Ngã tư Ga", "Ngã Tư Ga")
      .replaceAll("CVPM", "Công viên phần mềm")
      .replaceAll("CMT8", "Cách Mạng Tháng Tám")
      .replace(/(?:^| – )\(([^()]+)\)(?= – |$)/g, (m) =>
        m.replace(/[()]/g, ""),
      );
    const stops = name.split(" – ");
    const first = stops[0],
      last = stops.at(-1)!;
    const model = r.cars.at(-1) || "";
    const tag = r.tag ? " · " + r.tag : "";
    const label = name + tag;
    const old = classic.find((x) => x.number === number);
    const firstHint =
      sites[number] ||
      (stops.length > 2
        ? "Qua " + stops[1] + ", hướng đến " + last + "."
        : "Điểm đến là " +
          last +
          ". " +
          (model
            ? "Bảng ghi xe " + model + "."
            : "Mã tuyến gồm " + number.length + " ký tự."));
    const secondHint = ["114", "115"].includes(number)
      ? "Mã có 3 chữ số, tận cùng là " + number.at(-1) + "."
      : sites[number] && model
        ? "Mẫu xe ghi trong bảng là " +
          model +
          ". " +
          (stops.length > 1
            ? "Đầu xuất phát là " + first + "."
            : "Mã gồm ba chữ số.")
        : stops.length === 1
          ? "Loại xe ghi trong bảng là " + model + "."
          : "Khởi hành ở " +
            first +
            ". " +
            (stops.length > 2
              ? "Đi qua " + stops.slice(1, -1).join(" → ") + "."
              : "Đi đến " + last + ".");
    const hints = [
      firstHint,
      secondHint,
      label +
        " · Mã " +
        number.length +
        " ký tự, bắt đầu bằng " +
        number[0] +
        ".",
    ];
    const color = /vinfast/i.test(model)
      ? "Trắng – xanh VinBus"
      : /EV/.test(model)
        ? "Xanh dương"
        : old?.color || "Xanh lá";
    const funFact =
      old?.funFact ||
      (r.archive.length > 1
        ? "Trong bảng còn có tên “" + r.archive[0] + "”."
        : model
          ? "Một mẫu xe trong hồ sơ tuyến là " + model + "."
          : "Nhớ cặp địa danh " + name + " để lần sau bắt đúng xe!");
    const fuel = [
      /Vinfast|EV\b/i.test(r.cars.join(" ")) ? "Điện" : "",
      r.cars.some((x) => /CNG/i.test(x)) ? "CNG" : "",
      r.cars.some((x) => /diesel/i.test(x)) ? "Dầu" : "",
    ]
      .filter(Boolean)
      .join(" · ");
    return {
      ...r,
      number,
      name,
      stops,
      label,
      hints,
      model,
      color,
      funFact,
      fuel,
    };
  });
export type Route = (typeof routes)[number];
export const core = routes.filter(
  (r) =>
    (+r.number <= 133 && !["60", "111"].includes(r.number)) ||
    ["150", "152", "D4"].includes(r.number),
);
