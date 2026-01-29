import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "../_styles/global.scss";
import { AuthProvider } from "../_providers/AuthProvider";

const workSans = Work_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Lendsqr Dashboard",
  description: "Frontend engineering assessment implementation",
  icons: {
    icon: "/logo-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${workSans.variable} antialiased`}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
