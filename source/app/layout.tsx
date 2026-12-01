import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";

const V = "?v=20260723b";

export const metadata: Metadata = {
  metadataBase: new URL("https://webstrail.com"),
  title: "Webstrail",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  authors: [{ name: "Webstrail" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1280D4",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Design-system CSS (served from public, identical to the static site) */}
        <link
          rel="stylesheet"
          href={"/Webstrail%20Design%20System/styles.css" + V}
        />
        <link
          rel="stylesheet"
          href={"/Webstrail%20Design%20System/ui_kits/website/site.css" + V}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          rel="preconnect"
          href="https://api.fontshare.com"
          crossOrigin=""
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap"
          rel="stylesheet"
          media="print"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap"
          rel="stylesheet"
          media="print"
        />
        <link
          href="https://calendar.google.com/calendar/scheduling-button-script.css"
          rel="stylesheet"
        />
        <script
          src="https://calendar.google.com/calendar/scheduling-button-script.js"
          async
        />
        {/* fonts load async (display=swap); flip media once loaded so they never block first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){function f(){document.querySelectorAll('link[media=\"print\"][rel=\"stylesheet\"]').forEach(function(l){l.media='all'})}if(document.readyState!=='loading'){setTimeout(f,0)}else{document.addEventListener('DOMContentLoaded',f)}window.addEventListener('load',f)})();",
          }}
          id="fontSwap"
        />

        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-J3MDD3WDK6"
        ></script>
        <script
          id="gtag-script"
          dangerouslySetInnerHTML={{
            __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-J3MDD3WDK6');    
    `,
          }}
        ></script>

        {children}

        {/* Folio chatbot widget — loaded after the page is interactive, on every page */}
        <Script
          id="folio-chatbot"
          src="https://api-folio.webstrail.com/folio.js"
          strategy="afterInteractive"
          data-app-id="app_1a93660e7b6f4545"
          data-widget-key="wk_ySwXH5nCxyC2ZWfDB65SjDyQ_j2M9ZFi"
          data-api-base="https://api-folio.webstrail.com"
          data-primary="#F0611F"
        />
      </body>
    </html>
  );
}
