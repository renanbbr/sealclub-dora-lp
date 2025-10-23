import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "SealClub - Landing Page",
  description: "Landing page replicating Dora AI style for SealClub.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt">
      <body className="bg-background text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}