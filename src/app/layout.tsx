import type { Metadata } from "next";
import { profile } from "@/data/profile";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} | 링크나무`,
  description: profile.bio,
};

// 첫 화면이 그려지기 전에 테마를 적용해 깜빡임을 막는다.
const themeScript = `
(function () {
  var theme = null;
  try { theme = localStorage.getItem("theme"); } catch (e) {}
  var dark = theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.classList.toggle("dark", dark);
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans text-stone-800 antialiased dark:text-stone-100">
        {children}
      </body>
    </html>
  );
}
