import type { Metadata } from "next";
import "./globals.css";
import { cn } from "cn";
import { primaryFont, secondaryFont } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "burakdev",
  description: "Collection of blog experiments",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${primaryFont.className} ${secondaryFont.variable} h-full antialiased`}
    >
      <body className={cn("min-h-full flex flex-col")}>
        <main>{children}</main>
      </body>
    </html>
  );
}
