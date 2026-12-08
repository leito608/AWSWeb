import "./globals.css";

export const metadata = {
  title: "Lotto Lens | สถิติหวยไทย",
  description: "สำรวจสถิติผลสลากกินแบ่งรัฐบาลย้อนหลังจากข้อมูลในไฟล์",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
