import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.remanagesociety.in"
).replace(/\/$/, "");

export const SITE_NAME = siteConfig.name;

export type SeoRoute = {
  path: string;
  title: string;
  description: string;
  priority?: number;
  changeFrequency?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
};

export const seoRoutes: SeoRoute[] = [
  {
    path: "/",
    title: "ReManage Society - Society Management for Residents & Committees",
    description: siteConfig.description,
    priority: 1,
    changeFrequency: "weekly",
  },
  {
    path: "/solutions",
    title: "Society Management Platform Solutions | ReManage Society",
    description: "Explore ReManage Society workflows for gate security, billing, helpdesk, notices, amenities, and housing society governance.",
    priority: 0.8,
  },
  {
    path: "/features",
    title: "Housing Society Management App Features | ReManage Society",
    description: "See ReManage Society features for visitor approvals, maintenance billing, complaints, notices, amenities, documents, staff, and residents.",
    priority: 0.8,
  },
  {
    path: "/pricing",
    title: "Pricing for Housing Society Management Software | ReManage Society",
    description: "View transparent ReManage Society pricing for gated communities, RWAs, and apartment societies.",
    priority: 0.8,
  },
  {
    path: "/implementation",
    title: "Implementation and Onboarding | ReManage Society",
    description: "Plan a practical rollout for ReManage Society with workflow discovery, resident onboarding, training, and guided adoption.",
  },
  {
    path: "/security",
    title: "Security and Privacy | ReManage Society",
    description: "Learn how ReManage Society approaches role-based access, privacy-aware views, activity history, and data separation.",
  },
  {
    path: "/resources",
    title: "Housing Society Software Resources | ReManage Society",
    description: "Read practical resources for committees evaluating society management software and planning adoption.",
  },
  {
    path: "/about",
    title: "About ReManage Society",
    description: "Learn why ReManage Society is built for calmer, clearer, and more accountable housing society operations.",
  },
  {
    path: "/contact",
    title: "Contact ReManage Society",
    description: "Contact ReManage Society to book a demo and discuss workflows for your housing society or resident welfare association.",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | ReManage Society",
    description: "Read the ReManage Society privacy policy for resident, visitor, billing, and security data.",
  },
  {
    path: "/terms",
    title: "Terms and Conditions | ReManage Society",
    description: "Read the terms and conditions for using the ReManage Society platform.",
  },
  {
    path: "/refund",
    title: "Refund and Cancellation Policy | ReManage Society",
    description: "Review ReManage Society refund and cancellation rules for maintenance payments, failed transactions, and settlement timelines.",
  },
];

export function absoluteUrl(path: string) {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function findSeoRoute(path: string) {
  return seoRoutes.find((route) => route.path === path) ?? seoRoutes[0];
}

export function createPageMetadata(path: string): Metadata {
  const route = findSeoRoute(path);
  const url = absoluteUrl(route.path);

  return {
    title: route.title,
    description: route.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      url,
      title: route.title,
      description: route.description,
      siteName: SITE_NAME,
      images: [
        {
          url: absoluteUrl("/logo.png"),
          width: 512,
          height: 512,
          alt: `${SITE_NAME} Logo`,
        },
      ],
    },
    twitter: {
      card: "summary",
      title: route.title,
      description: route.description,
      images: [absoluteUrl("/logo.png")],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
  };
}
