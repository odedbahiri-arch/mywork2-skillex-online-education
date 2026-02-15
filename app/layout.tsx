import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Skillex Online Education",
  description: "Skillex Online Education - Watch. Learn. Grow.",
  icons: {
    icon: "/images/favicon.jpg",
    apple: "/images/webclip.png",
  },
  openGraph: {
    title: "Skillex Online Education",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="w-mod-js w-mod-ix wf-loading"
      data-wf-page="6990572bfccdac4364f7c8ab"
      data-wf-site="69905728fccdac4364f7c847"
      suppressHydrationWarning
    >
      <head>
        {/* Webflow CSS - loaded via link tags to avoid webpack url() resolution */}
        <link href="/css/normalize.css" rel="stylesheet" />
        <link href="/css/webflow.css" rel="stylesheet" />
        <link
          href="/css/skillex-online-education-9ca9dc.webflow.css"
          rel="stylesheet"
        />
        <link href="/css/globals.css" rel="stylesheet" />

        {/* External CSS */}
        <link
          href="https://cdn.jsdelivr.net/npm/swiper@8/swiper-bundle.min.css"
          rel="stylesheet"
        />
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/remodal/1.1.1/remodal.min.css"
          rel="stylesheet"
        />
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/remodal/1.1.1/remodal-default-theme.min.css"
          rel="stylesheet"
        />

        {/* Google Fonts */}
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link
          href="https://fonts.gstatic.com"
          rel="preconnect"
          crossOrigin="anonymous"
        />

        {/* WebFont loader + Webflow mod-js (must run early) */}
        <Script
          src="https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js"
          strategy="beforeInteractive"
        />
        <Script id="webfont-config" strategy="beforeInteractive">
          {`WebFont.load({ google: { families: ["Varela:400"] } });`}
        </Script>
        <Script id="webflow-mod-js" strategy="beforeInteractive">
          {`!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);`}
        </Script>
        <Script id="block-form-submit" strategy="beforeInteractive">
          {`document.addEventListener('submit',function(e){e.preventDefault();},true);`}
        </Script>
      </head>
      <body suppressHydrationWarning>
        {children}

        {/* jQuery - must load before everything else */}
        <Script
          src="https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=69905728fccdac4364f7c847"
          strategy="afterInteractive"
        />

        {/* Webflow runtime */}
        <Script src="/js/webflow.js" strategy="afterInteractive" />

        {/* Remodal globals config + library */}
        <Script id="remodal-globals" strategy="afterInteractive">
          {`window.REMODAL_GLOBALS = { DEFAULTS: { hashTracking: false } };`}
        </Script>
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/remodal/1.1.1/remodal.min.js"
          strategy="afterInteractive"
        />

        {/* Swiper */}
        <Script
          src="https://cdn.jsdelivr.net/npm/swiper@8/swiper-bundle.min.js"
          strategy="afterInteractive"
        />

        {/* SmoothScroll */}
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/smoothscroll/1.4.10/SmoothScroll.min.js"
          strategy="afterInteractive"
        />

        {/* Froogaloop for Vimeo */}
        <Script
          src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/3/froogaloop.js"
          strategy="afterInteractive"
        />

        {/* Custom init scripts - runs after all libs are loaded */}
        <Script src="/js/custom.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
