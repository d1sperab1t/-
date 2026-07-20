import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "从山野到城市｜跨界成长计划",
  description: "为想跨界的 IP、博主与城市创作者打造的山野成长与城市共建计划。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
