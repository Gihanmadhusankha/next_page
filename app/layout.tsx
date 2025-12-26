import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import WrapperNav from "./components/Home/Navbar/WrapperNav";
import './globals.css';
import ScrollToTopButton from "./components/Helper/ScrollToTop/ScrollToTop";
import ScrollToTop from "./components/Helper/ScrollToTop/ScrollToTop";
const font=Rubik({
  subsets:["latin"],
})

export const metadata: Metadata = {
  title: "Next  App",
  description: "A modern landing page using next js 16",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${font.className} antialiased`}
      >
        <WrapperNav/>
        {children}
        <ScrollToTop/>
      </body>
    </html>
  );
}
