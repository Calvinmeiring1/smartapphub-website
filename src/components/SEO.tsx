import { useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";

import { MetadataContext } from "./PageMetadata";

import { shareImage } from "./pageLinks";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogType?: string;
  appleAppId?: string;
}

export default function SEO({
  title,
  description,
  canonical: suppliedCanonical,
  ogType = "website",
  appleAppId
}: SEOProps) {
  const { pathname } = useLocation();
  const canonical = suppliedCanonical ?? `https://smartapphub.co.za${pathname}`;
  const metadata = useContext(MetadataContext);
  if (metadata) metadata.current = { title, description, canonical, ogType, appleAppId };
  useEffect(() => {
    if (typeof window === "undefined") return;
    // Update title
    document.title = title;

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", description);
    }

    // Update OG tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", description);

    const ogTypeTag = document.querySelector('meta[property="og:type"]');
    if (ogTypeTag) ogTypeTag.setAttribute("content", ogType);

    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonical);
    const image = shareImage(pathname.startsWith("/profile") ? "/sitters" : new URL(canonical).pathname);
    document.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]').forEach(tag => tag.setAttribute("content", image));

    // Update Canonical
    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) {
      canonicalTag.setAttribute("href", canonical);
    } else {
      canonicalTag = document.createElement("link");
      canonicalTag.setAttribute("rel", "canonical");
      canonicalTag.setAttribute("href", canonical);
      document.head.appendChild(canonicalTag);
    }

    let appBanner = document.querySelector<HTMLMetaElement>('meta[name="apple-itunes-app"]');
    if (appleAppId) {
      if (!appBanner) {
        appBanner = document.createElement("meta");
        appBanner.name = "apple-itunes-app";
        document.head.appendChild(appBanner);
      }
      appBanner.content = `app-id=${appleAppId}`;
    } else {
      appBanner?.remove();
    }
    return () => appBanner?.remove();
  }, [title, description, canonical, ogType, appleAppId, pathname]);

  return null;
}
