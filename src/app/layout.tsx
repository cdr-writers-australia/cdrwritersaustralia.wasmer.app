import type { Metadata } from "next";
import Link from "next/link";
import { ADDRESS, EMAIL, MAIN, SITE, socials } from "../lib/data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "CDR Writers Australia App(s) Download for EA Skills Assessment", template: "%s | CDR Writers Australia" },
  description: "Get the CDR Writers Australia app for your Engineers Australia skills assessment: CDR writing, audit and rejected CDR help.",
  icons: { icon: "/favicon.ico" },
};
const org = {
  "@context": "https://schema.org", "@type": "Organization", name: "CDR Writers Australia",
  url: MAIN, email: EMAIL, address: ADDRESS, sameAs: socials.map((s) => s[1]),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body>
        <link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,400..800&display=swap" rel="stylesheet" />
        <header>
          <Link href="/" className="brand"><img src="/logo.png" alt="" height="36" />CDR Writers Australia</Link>
          <nav aria-label="Main">
            <Link href="/">Home</Link><Link href="/websites/">Websites</Link><Link href="/listings/">Listings</Link>
            <Link href="/brand-hub/">Brand Hub</Link><Link href="/faq/">FAQ</Link>
          </nav>
        </header>
        <main>{children}</main>
                <footer>
          <p>
            We are a CDR writing app owned by{" "}
            <a href={MAIN} rel="nofollow">CDR Writers Australia</a> - a subordinate unit of{" "}
            <a href="https://cdraustralia.org/" rel="nofollow">CDR Australia</a> - the world’s #1 legit CDR writing firm.
          </p>
          <p>Official website: <a href={MAIN} rel="nofollow">{MAIN}</a></p>
          <p>Parent brand: <a href="https://cdraustralia.org/" rel="nofollow">https://cdraustralia.org/</a></p>
          <p>{ADDRESS}. <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </body>
    </html>
  );
}
