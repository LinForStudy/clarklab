import type {Metadata} from "next";
import "./globals.css";
import {Header,Footer} from "@/components/site-shell";
import {UmamiScript} from "@/components/analytics/umami-script";
import {SiteVisitTracker} from "@/components/analytics/content-metric";
import {defaultDescription,defaultKeywords,siteName,siteUrl} from "@/lib/seo";

export const metadata:Metadata={
  metadataBase:new URL(siteUrl),
  title:{default:siteName,template:`%s - ${siteName}`},
  description:defaultDescription,
  keywords:defaultKeywords,
  icons:{icon:"/favicon.svg"},
  alternates:{canonical:"/"},
  openGraph:{title:siteName,description:defaultDescription,url:siteUrl,siteName,type:"website",images:[{url:"/og/clarklab.webp",width:1200,height:630}]},
  twitter:{card:"summary_large_image",title:siteName,description:defaultDescription,images:["/og/clarklab.webp"]}
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="zh-CN"><body><Header/><main>{children}</main><Footer/><SiteVisitTracker/><UmamiScript/></body></html>;
}