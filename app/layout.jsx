import "./globals.css";

export const metadata = {
  title: "Garansi Lazaro 2 Tahun",
  description: "Syarat dan Ketentuan Garansi Mesin Lazaro",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
