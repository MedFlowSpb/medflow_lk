import { ReactNode } from "react";
import { Inter } from "next/font/google";
import Header from "./_components/Header";
import "./_styles/global.css";
import "./_styles/buttons.css";
import "./_styles/list.css";
import "./_styles/filters.css";
import "./_styles/overlay.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap"
});

export const metadata = {
  title: "MedFlow",
  description: "Личный кабинет Medflow",
  icons: {
    icon: "/favicon.ico"
  }
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <Header />
        {children}
      </body>
    </html>
  );
}