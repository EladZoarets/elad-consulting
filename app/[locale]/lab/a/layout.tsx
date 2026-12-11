import { Frank_Ruhl_Libre } from "next/font/google";

const frank = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-frank",
  display: "swap",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`${frank.variable} lab-a`}>{children}</div>;
}
