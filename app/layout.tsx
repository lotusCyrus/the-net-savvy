import CSSProvider from "./components/CSSProvider";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/index";
import "./globals.css";

export const metadata = {
  title: "The Net Savvy",
  description: "The Net Savvy Official website",
  icons: {
    icon: '/icon.png',
  },
 
};
export const viewport = {
  themeColor: "#6C31FF",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CSSProvider />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
