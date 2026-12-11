import { Assistant } from "next/font/google";

const assistant = Assistant({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-assistant",
  display: "swap",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`${assistant.variable} lab-b`}>{children}</div>;
}
