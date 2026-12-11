import { JetBrains_Mono, Rubik } from "next/font/google";

const rubik = Rubik({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-rubik",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`${rubik.variable} ${mono.variable} lab-c`}>{children}</div>;
}
