import Link from "next/link";

export default function RootLayout({
  children,
  header,
  analystics,
  auth,
  catch_all,
}: Readonly<{
  children: React.ReactNode;
  header: React.ReactNode;
  analystics: React.ReactNode;
  auth: React.ReactNode;
  catch_all: React.ReactNode;
}>) {
  const isLogged = true;
  if (!isLogged) {
    return auth;
  }
  return (
    <div>
      <nav className="flex gap-3">
        <Link href={"/parallel_routes"}>Parallel</Link>
        <Link href={"/parallel_routes/settings"}>Settings</Link>
      </nav>
      {header}
      {children}
      {analystics}
      {catch_all}
    </div>
  );
}
