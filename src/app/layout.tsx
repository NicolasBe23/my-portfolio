import "./globals.css";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { I18nProvider } from "./providers";
import Header from "./header/page";
import Footer from "./footer/page";
import NProgressLoader from "@/components/loading/nprogress-loader";
import { getRequestLanguage } from "@/lib/i18n/server";
import { translationResources } from "@/lib/i18n/resources";

const montserrat = Montserrat({ subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const language = await getRequestLanguage();
  const metadata = translationResources[language].translation.metadata;

  return {
    title: language === "en" ? "Hi, I'm Nicolas Silva" : metadata.title,
    description: metadata.description,
    icons: { icon: "/images/favicon.ico" },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const language = await getRequestLanguage();

  return (
    <html lang={language}>
      <body
        className={`${montserrat.className} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <I18nProvider language={language} resources={translationResources}>
          <NProgressLoader />
          <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col gap-8 px-4 py-6 sm:px-6 md:gap-10 md:py-8 lg:px-8 xl:px-10">
            <Header />
            <main className="min-w-0 flex-1 py-4 md:py-6">
              {children}
            </main>
            <Footer />
          </div>
        </I18nProvider>
      </body>
    </html>
  );
}
