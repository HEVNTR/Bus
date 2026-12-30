import "./globals.css";
import type { Metadata } from "next";
const url =
  process.env.SITE_URL ||
  "https://" +
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      process.env.VERCEL_URL ||
      "localhost:3000");
const title = "Thánh Bắt Bus TP.HCM";
const description =
  "Ba tấm vé, 134 tuyến thử thách, 183 tuyến trong kho buýt Sài Gòn. Đoán số xe, hỏi bác tài và rủ bạn bè tranh danh hiệu Tài xế huyền thoại!";
export const metadata: Metadata = {
  metadataBase: new URL(url.replace("https://localhost", "http://localhost")),
  title,
  description,
  openGraph: {
    title,
    description,
    locale: "vi_VN",
    type: "website",
    url: "/",
    images: [{ url: "/share.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/share.png"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
