import { dana } from "@/configs/fonts/fonts";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={dana.variable} lang="fa" dir="rtl">
      <body className="min-h-screen flex flex-col">
        <header className="bg-gray-200 h-20 flex justify-center items-center">
          دوره معماری ری اکت
        </header> 
        <div className="flex justify-center items-center flex-1">
        {children}
        </div>
        <footer className="bg-gray-200 h-20 flex justify-center items-center">
          این یک فوتر است
        </footer>
      </body>
    </html>
  );
}
