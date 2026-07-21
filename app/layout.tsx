import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-theme="light"
      data-accent="aqua"
      data-density="comfortable"
      data-radius="round"
    >
      <body>{children}</body>
    </html>
  );
}
