import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="rtl">
      <body className="min-h-screen flex flex-col">
        <header className="bg-gray-200 h-20 flex justify-center items-center">
          This is header
        </header> 
        <div className="flex justify-center items-center flex-1">
        {children}
        </div>
        <footer className="bg-gray-200 h-20 flex justify-center items-center">
          This is Footer
        </footer>
      </body>
    </html>
  );
}
