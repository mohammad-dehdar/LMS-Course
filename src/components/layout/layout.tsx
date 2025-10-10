import { ThemeProvider } from "next-themes";
import { dana } from "@/configs/fonts/fonts";
import { Header, Footer } from "./index";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <html className={dana.variable} lang="fa" dir="rtl">
      <body className="min-h-screen flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <div className="flex justify-center items-center flex-1">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
