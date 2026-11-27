import "./globals.css";
import type { Metadata } from "next";
import Providers from "./providers";
import Navbar from "./components/navbar";
export const metadata: Metadata = {
  title: "DOMORA : homes and land in Ghana",
  description: "Verified properties across Ghana.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
        
          <main>{children}</main>
          <footer className="mt-24 border-t border-neutral-200 py-10 text-sm text-neutral-500">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              © 2026 DOMORA Estates, Accra. We check every title at the Lands
              Commission before marking it verified.
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
