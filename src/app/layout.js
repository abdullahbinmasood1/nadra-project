import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Digital Citizen ID System",
  description: "A NADRA-inspired citizen registration and verification system",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}