import type { Metadata } from "next";
import { Instrument_Sans, Mulish, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-mulish",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-source-code-pro",
});

export const metadata: Metadata = {
  title: "Twinka Singhal — Lead Generation, SEO & Performance Marketing",
  description:
    "I generate qualified leads through LinkedIn, email, SEO, local search, and paid ads—handing your team warm enquiries across the USA, Canada, UK, India, and the GCC.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${mulish.variable} ${instrumentSans.variable} ${sourceCodePro.variable} scroll-smooth`}
    >
      <body className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-teal-brand selection:text-light-on-primary">
        {children}
      </body>
    </html>
  );
}
