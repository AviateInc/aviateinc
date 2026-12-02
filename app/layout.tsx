import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";
import SplashScreen from "./components/splash-screen";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Aviate Enterprises, Inc. | Your Solutions Provider",
    description:
        "Government procurement, contracting, and preparedness solutions from Aviate Enterprises, Inc. A veteran owned business supporting your mission.",
};

// Resolve the saved preference before paint; CSS handles system mode without JavaScript.
const themeScript = `(function(){try{var t=localStorage.getItem('aviateinc-theme');document.documentElement.dataset.theme=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            data-scroll-behavior="smooth"
            suppressHydrationWarning
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <head>
                <script
                    id="aviateinc-theme-init"
                    dangerouslySetInnerHTML={{ __html: themeScript }}
                />
            </head>
            <body>
                <SplashScreen>
                    <a
                        className="fixed -top-24 left-4 z-110 border-2 border-accent bg-surface p-4 text-ink focus:top-4"
                        href="#main-content"
                    >
                        Skip to content
                    </a>
                    <SiteHeader />
                    <main className="flex-1 outline-none" id="main-content" tabIndex={-1}>
                        {children}
                    </main>
                    <SiteFooter />
                </SplashScreen>
            </body>
        </html>
    );
}
