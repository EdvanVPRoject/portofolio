import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://edvan-portofolio.vercel.app"),
  title: "Edvan Nuriana Putra Septia, S.Kom. — IT System & Data Automation, Fullstack Developer & QA Engineer",
  description:
    "Portofolio Resmi Edvan Nuriana Putra Septia, S.Kom. Lulusan S1 Sistem Komputer UNIKOM (IPK 3.53), saat ini IT System & Data Automation Intern di PT Garudafood Putra Putri Jaya Tbk (Nov 2026–Mei 2027). Spesialisasi Fullstack Web & Mobile (React 19, Next.js, TypeScript, Cloudflare Workers/D1, Flutter), Data Automation & BI (Excel, Power BI, Python, Google Apps Script, SQL), serta QA Testing (Vitest, API Testing).",
  keywords: [
    "Edvan Nuriana Putra Septia",
    "Edvan Nuriana",
    "Garudafood",
    "IT System & Data Automation",
    "Fullstack Developer",
    "Quality Assurance Engineer",
    "QA Tester",
    "Data Analyst",
    "Data Automation",
    "Power BI",
    "Software Engineer",
    "Mobile Developer",
    "Flutter",
    "Next.js",
    "React 19",
    "Cloudflare Workers",
    "Cloudflare D1",
    "Google Apps Script",
    "Vitest",
    "Node.js",
    "Python",
    "SQL",
    "Tableau",
    "Sistem Komputer UNIKOM",
    "Cisco CCNA",
  ],
  authors: [{ name: "Edvan Nuriana Putra Septia, S.Kom." }],
  openGraph: {
    title: "Edvan Nuriana Putra Septia, S.Kom. — IT System & Data Automation, Fullstack Developer & QA Engineer",
    description:
      "IT System & Data Automation Intern di PT Garudafood Putra Putri Jaya Tbk (Nov 2026–Mei 2027) · Lulusan S1 Sistem Komputer UNIKOM (IPK 3.53). Terbuka untuk Freelance, kolaborasi teknis, & peluang Full-Time mulai Mei 2027.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${dmSans.variable} scroll-smooth dark`}
    >
      <body className="font-sans antialiased bg-[#0A0A0C] text-zinc-100 min-h-screen selection:bg-emerald-500/25 selection:text-emerald-200">
        {children}
      </body>
    </html>
  );
}
