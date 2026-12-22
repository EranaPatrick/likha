import type { Metadata } from "next";
import { Suspense } from "react";
import { Hanken_Grotesk } from "next/font/google";
import Header from "@/components/Header";
import Account from "@/components/Account";
import Footer from "@/components/Footer";
import { ViewProvider } from "@/components/ViewContext";
import "./globals.css";

const sans = Hanken_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Likha",
  description: "Browse and inquire about art from independent artists",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <ViewProvider>
          <Header
            account={
              <Suspense fallback={null}>
                <Account />
              </Suspense>
            }
          />
          {children}
          <Footer />
        </ViewProvider>
      </body>
    </html>
  );
}
