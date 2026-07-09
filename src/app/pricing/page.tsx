import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import PricingPage from "./ClientPage";

export const metadata: Metadata = createPageMetadata("/pricing");

export default PricingPage;
