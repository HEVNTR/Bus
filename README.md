# Thánh Bắt Bus TP.HCM

## 1. Tạo bản làm việc

Cài Node.js 24 LTS kèm npm và Git. Giải nén ZIP vào một thư mục mới tên thanh-bat-bus. Mở thư mục có package.json trong VS Code rồi chọn Terminal → New Terminal. Dự án đã có cấu trúc Next.js App Router, không cần chạy create-next-app.

## 2. Cài và chạy

```sh
npm ci
npm run dev
```

Truy cập http://localhost:3000. Dừng bằng Ctrl+C. Muốn thử nhanh không cần cài đặt, mở bản HTML độc lập được gửi kèm bên ngoài ZIP. Bản HTML là ảnh chụp mã tại thời điểm bàn giao, thao tác sửa dự án chỉ cập nhật bản Next.js.

## 3. Kiểm tra trước khi đưa lên mạng

```sh
npm run build
npm start
```

Kiểm tra hai chế độ, chọn đáp án rồi bấm vé. Thử nhập 8 thay 08, nhập D4, mở thêm gợi ý, dùng mỗi trợ giúp một lần, trả lời sai ba lần, xem kết quả rồi chơi lại. Tải lại trang để kiểm tra kỷ lục. Điểm cao và trạng thái âm thanh lưu theo trình duyệt. Nếu trình duyệt chặn lưu trữ, trò chơi vẫn hoạt động nhưng không giữ được dữ liệu sau khi tải lại.

## 4. Đưa dự án lên Vercel

1. Tạo kho GitHub trống. Trong thư mục dự án, chạy các lệnh dưới đây sau khi thay TEN_TAI_KHOAN và TEN_KHO bằng thông tin thực.
```sh
git init
git add .
git commit -m "Thánh Bắt Bus TP.HCM"
git branch -M main
git remote add origin https://github.com/TEN_TAI_KHOAN/TEN_KHO.git
git push -u origin main
```
2. Mở https://vercel.com/new và nhập kho GitHub vừa tạo. Chọn thư mục gốc có package.json, preset Next.js và Node.js 24.x. Giữ lệnh build mặc định. Bấm Deploy.
3. Mở tên miền production. Nếu dùng tên miền riêng hoặc đường dẫn chia sẻ sai, vào Settings → Environment Variables, thêm SITE_URL bằng URL đầy đủ bắt đầu với https:// của tên miền chính, lưu và Redeploy. Mặc định dùng VERCEL_PROJECT_PRODUCTION_URL rồi VERCEL_URL. Trên máy cá nhân mặc định là http://localhost:3000.
4. Mở đường dẫn /share.png trên tên miền thật. Kiểm tra og:image trong mã nguồn trang và thử dán URL vào Facebook Sharing Debugger. Ảnh cần được truy cập công khai. Nút chia sẻ sao chép địa chỉ trang đang chơi nên hãy dùng tên miền production. Bản file ngoại tuyến không chèn đường dẫn cục bộ.

Tài liệu https://vercel.com/docs/frameworks/full-stack/nextjs

## 5. Bộ 134 và kho mở rộng

Bộ 134 gồm mã 01 đến 133 trừ 60 và 111 (được đánh dấu ngừng trong bảng), cộng 150, 152, D4. Đây là bộ chơi tự chọn, không khẳng định 134 tuyến đang vận hành. Mã 134 ở PDF trang 8 trống tên. Tất cả 183 tuyến có tên đều chơi được trong bộ mở rộng. 23 dòng còn lại được liệt kê cuối Sổ tuyến. Tổng 206 mã theo cột MST, giữ nguyên cách phân biệt mã có dấu gạch chéo hoặc tiền tố chữ. Tên tuyến đã chuẩn hóa cách viết và chọn một phiên bản cho mỗi mã. Tư liệu nhiều thời kỳ không dùng làm hướng dẫn đi xe hiện hành.

- data/archive.json chứa danh mục trích từ 10 trang đầu PDF do người chơi cung cấp. Để thêm tuyến, sao chép đối tượng hiện có và sửa number, name, cars, archive, page, voice. Dùng dấu “ – ” giữa các địa điểm. Thêm tag cho mã trùng lộ trình. Không tự điền cự ly nếu thiếu số liệu.
- data/routes.ts tạo kho câu hỏi, gợi ý và thông tin thẻ. Chỉnh sites để đặt gợi ý riêng, core để chọn bộ mặc định. data/classic.ts chỉ giữ tư liệu bản trước cho màu minh họa và câu vui. Gợi ý chơi thực tế dùng data/routes.ts.
- data/vehicles.ts chứa câu đố có liên kết nguồn. Dòng xe trong archive được ghi nhận qua nhiều thời kỳ, không nhất thiết đang hoạt động. Thẻ chỉ nêu nhiên liệu khi có dấu hiệu rõ trong dữ liệu. D4 có bổ sung cự ly và trường theo thông tin VinFast công bố năm 2022.
- Thêm âm thanh tương ứng tại public/voices/MÃ.mp3, giữ số 0 đầu, thay dấu / bằng _. 183 tệp là lời thông báo mô phỏng bằng giọng tổng hợp vi của eSpeak NG, không phải ghi âm của nhà xe. Người chơi có thể mở phụ đề.
- data/scenes.ts ghép tám tranh vector tự vẽ trong components/Scene.tsx với các tuyến phù hợp. data/transit.ts định nghĩa mạng giả lập hai chiều và tìm chuỗi ít lần đổi xe nhất. Mạng gộp điểm theo tên, không mô phỏng thời gian thực hoặc khoảng cách đi bộ.

## 6. Cách chơi

- Trắc nghiệm, đoán số, nghe loa, sinh tồn dùng kho 134 hoặc 183. Trắc nghiệm ưu tiên đáp án gây nhiễu có địa danh chung. Mở thêm gợi ý trong đoán số giảm 100 xuống 70 rồi 40 điểm. Điền 8 hoặc 08 đều được. Chọn đáp án rồi Bấm vé.
- Sinh tồn có 60 giây, chạm đáp án để xác nhận, đúng cộng 3 giây, sai mất vé. Đồng hồ tính cả lúc đọc hướng dẫn. Sai ba lần hoặc hết thời gian sẽ kết thúc.
- Nhìn cảnh có 60 cặp tranh và tuyến. Nối chuyến có 252 cặp điểm đi và đến, kèm biến thể ngập đường. Bấm Xem mạng tuyến để đối chiếu. Tránh tuyến bị chặn trong trò chơi. Sành dòng xe dùng các tuyến có dữ liệu xe và bốn câu tra cứu web.
- Hỏi bác tài, Bản đồ, Vé tháng mỗi quyền dùng một lần mỗi lượt thường. Sự kiện ở chế độ thường có xác suất 20%, gồm kẹt xe, tăng tốc, x2 điểm hoặc ngập trong Nối chuyến.
- Tuyến hôm nay giống nhau theo ngày Việt Nam, có ba lần đoán, mỗi lần sai tự mở thêm manh mối. Kết quả chia sẻ không lộ đáp án. Trò này không dùng quyền trợ giúp hay sự kiện.
- Kỷ lục, bộ sưu tập, lượt chơi mỗi ngày và 20 điểm cao nhất được lưu trên trình duyệt. Đổi tên trong Xếp hạng trước khi chơi chung máy. Không có máy chủ đồng bộ hoặc chống gian lận. Các mốc danh hiệu là 0, 200, 600, 1200 và 2000.
- Kiểm tra dữ liệu bằng lệnh npx tsx verify.ts sau khi cài thư viện. Khi thay đổi số tuyến, cập nhật các kiểm tra tương ứng. Thay ảnh chia sẻ public/share.png khi đổi tên.

## 7. Tài liệu tham khảo

- PDF Danh sách các tuyến xe buýt trên địa bàn Thành phố Hồ Chí Minh (từ 2002 đến nay) do người dùng cung cấp.
- https://www.vinbus.vn/vinbus-chinh-thuc-van-hanh-tuyen-xe-buyt-dien-dau-tien-tai-thanh-pho-ho-chi-minh
- https://www.vingroup.net/tin-tuc-su-kien/bai-viet/4827/vinbus-van-hanh-9-tuyen-buyt-dien-moi-tai-tphcm
- https://vinfastauto.com/vn_vi/xe-buyt-dien-vinbus-tp-ho-chi-minh

## 8. Ghim điểm Sài Gòn và Ghim này ở đâu?

Mở hai thẻ đầu tiên ở màn hình chính. Hai trò dùng 18 vị trí trong data/places.ts. Một lượt lấy ngẫu nhiên 5 mốc không lặp. Có thể xin gợi ý khu vực. Các tuyến hiển thị để gợi nhớ địa danh theo bảng, không đại diện cho mọi trạm dừng hiện nay.

Ghim điểm Sài Gòn cho phép chạm lại để di chuyển ghim trước khi chốt. Bấm + để phóng to quanh vị trí đã chọn, bấm − để thu nhỏ. Điểm đỏ là dự đoán, điểm xanh là mốc tham chiếu. Khoảng cách đường chim bay tính theo công thức Haversine từ vĩ độ và kinh độ rồi làm tròn tới mét. Tối đa 500 điểm khi lệch không quá 250 m, giảm tuyến tính cho đến 0 điểm ở 6 km. Trong bán kính 1 km tính một lượt gần đúng. Số lần gần đúng và điểm tích lũy hiển thị riêng.

Ghim này ở đâu cho sẵn ghim xanh và 4 địa danh. Chọn đúng được 500 điểm. Xếp hạng và chia sẻ dùng tổng điểm trên 2.500.

Sơ đồ SVG vẽ giản lược dùng để chơi, hiển thị địa danh theo tên quận quen thuộc. Không dùng để dẫn đường. Mốc chấm điểm là vị trí tham chiếu trong game, có thể khác cổng vào hoặc vị trí trạm. Sân bay lấy mốc vùng đường băng. Vùng hiển thị trải từ 10,715 đến 10,865 độ Bắc và 106,602 đến 106,752 độ Đông. Khi thêm điểm nên kiểm tra nằm trong khung, nhập đủ tọa độ, tên, số xe và gợi ý.

### Nguồn đối chiếu địa danh

Dữ liệu tham khảo có sử dụng OpenStreetMap contributors qua Mapcarta. https://www.openstreetmap.org/copyright

Ben Thanh Market - Map (https://mapcarta.com/W39514795/Map)

Saigon Railway Station Map - Ho Chi Minh City, Vietnam (https://mapcarta.com/W255284647)

Bản đồ Bến xe Miền Tây - Trạm xe buýt - Quận Sáu, Thành phố Hồ Chí Minh, Việt Nam (https://mapcarta.com/vi/N9587252977)

Eastern Bus Terminus (https://en.wikipedia.org/wiki/Eastern_Bus_Terminus)

Bến xe Chợ Lớn Map - Bus station - Ho Chi Minh City, Vietnam (https://mapcarta.com/N9587246059)

Đầm Sen Park Map - Theme park - Quận Mười Một, Ho Chi Minh City, Vietnam (https://mapcarta.com/W32735046)

Ba Son Station Map - Metro station - District 1, Ho Chi Minh City, Vietnam (https://mapcarta.com/W1163010587)

Van Thanh Park Map - Metro station - Ho Chi Minh City, Vietnam (https://mapcarta.com/N11586280298)

Bến xe An Sương Map - Bus station - Hóc Môn district, Ho Chi Minh City, Vietnam (https://mapcarta.com/W147177662)

Tan Son Nhat International Airport Map - Binh Tan District, Ho Chi Minh City, Vietnam (https://mapcarta.com/Tan_Son_Nhat_International_Airport)

Bản đồ VPĐD Công ty Phát triển Phần mềm Quang Trung - Quận Gò Vấp, Thành phố Hồ Chí Minh, Việt Nam (https://mapcarta.com/vi/N13423836101)

Ngã tư Hàng Xanh (Openstreetmap Node) — Map & Info (https://vn.geoview.info/nga_tu_hang_xanh%2C2899907852n)

Ho Chi Minh City Opera House (https://en.wikipedia.org/wiki/Ho_Chi_Minh_City_Opera_House)

Saigon Zoo and Botanical Gardens Map - Park - District 1, Ho Chi Minh City, Vietnam (https://mapcarta.com/W32735038)

Bình Tây Market (https://en.wikipedia.org/wiki/B%C3%ACnh_T%C3%A2y_Market)

September 23rd Park (https://en.wikipedia.org/wiki/September_23rd_Park)

Bản đồ Đại học Tôn Đức Thắng - Quận Bảy, Thành phố Hồ Chí Minh, Việt Nam (https://mapcarta.com/vi/N10633729996)

Chợ An Đông · Kho dữ liệu Văn hóa số Quốc gia (https://dt.gov.vn/data/cho-an-dong)
