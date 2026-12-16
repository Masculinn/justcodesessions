import { DemoReady } from "@/components/demo-ready";
import { primaryFont, secondaryFont } from "@/lib/fonts";
import { cn } from "cn";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "justcodebase",
  description: "Collection of blog experiments",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        primaryFont.className,
        secondaryFont.variable,
        "antialiased",
      )}
    >
      <body className="overflow-x-hidden overflow-y-scroll h-screen w-full scrollbar-custom">
        {children}
        <DemoReady />
      </body>
    </html>
  );
}
