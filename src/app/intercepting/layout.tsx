import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <nav className="flex gap-2">
        <Link href={`/intercepting/`}>Home</Link>
        <Link href={`/intercepting/about`}>About</Link>
        <Link href={`/intercepting/feeds`}>Feeds</Link>
        <Link href={`/three_dot`}>ThreeDot</Link>
      </nav>
      {children}
    </div>
  );
}
