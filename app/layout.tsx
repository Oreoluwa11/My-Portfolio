import "./globals.css";
import { Inter, Poppins } from "next/font/google";
import Header from "@/components/Navigation/Header";
import Footer from "@/components/Navigation/Footer";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "Anoba Rahmat | Frontend Engineer",
  description:
    "Frontend Engineer in Lagos, Nigeria building responsive, user-focused web and mobile apps with React, Next.js, TypeScript and Flutter.",
  metadataBase: new URL("https://anoba-rahmat.vercel.app"),
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-sans`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster position="bottom-right" theme="light" richColors closeButton />
      </body>
    </html>
  );
}
