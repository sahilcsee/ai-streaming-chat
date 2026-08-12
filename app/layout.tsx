import "./globals.css";
import Link from "next/link";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>
        <nav className="border-b bg-white">
  <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
    <Link href="/" className="text-xl font-bold">
      My Project
    </Link>

    <div className="flex flex-wrap gap-4 text-sm">
      <Link href="/" className="hover:underline">
        Home
      </Link>

      <Link href="/about" className="hover:underline">
        About
      </Link>

      <Link href="/projects" className="hover:underline">
        Projects
      </Link>

      <Link href="/contact" className="hover:underline">
        Contact
      </Link>

      <Link href="/health" className="hover:underline">
        Health
      </Link>
    </div>
  </div>
</nav>

        {children}
      </body>
    </html>
  );
}