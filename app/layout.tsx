import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://oktaveian.dev"),
  title: "Oktaveian Aliansyah | Data Scientist & Analyst Portfolio",
  description:
    "Portofolio Oktaveian Aliansyah - Data Scientist & Data Analyst. Spesialisasi dalam pengolahan data skala besar, Machine Learning, dan Sistem Rekomendasi.",
  keywords: [
    "Data Scientist",
    "Data Analyst",
    "Machine Learning",
    "Sistem Rekomendasi",
    "Python",
    "SQL",
    "Oktaveian Aliansyah",
  ],
  authors: [{ name: "Oktaveian Aliansyah" }],
  openGraph: {
    title: "Oktaveian Aliansyah | Data Scientist & Analyst",
    description:
      "Mengubah data menjadi wawasan yang bermakna. Portofolio Data Science, Machine Learning, dan Sistem Rekomendasi.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/profile.jpg",
        width: 800,
        height: 800,
        alt: "Oktaveian Aliansyah",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          type="image/svg+xml"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%231A1A1A'><polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'/></svg>"
        />
      </head>
      <body className="antialiased min-h-screen text-[#1A1A1A] selection:bg-[#B6F23C] selection:text-[#1A1A1A]">
        {children}
      </body>
    </html>
  );
}
